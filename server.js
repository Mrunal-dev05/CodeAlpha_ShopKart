require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { initDb, run, get, all } = require('./database/db');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'codealpha_shopkart_dev_secret_2026';

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Auth Middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Authentication required' });

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session token' });
  }
}

function hydrateProduct(row) {
  return {
    id: row.id,
    title: row.title,
    brand: row.brand,
    category: row.category,
    price: row.price,
    mrp: row.mrp,
    rating: row.rating,
    reviewCount: row.review_count,
    assured: Boolean(row.assured),
    dealTag: row.deal_tag,
    deliveryText: row.delivery_text,
    stock: row.stock,
    seller: row.seller,
    image: row.image,
    variants: JSON.parse(row.variants_json || '[]'),
    highlights: JSON.parse(row.highlights_json || '[]'),
    specs: JSON.parse(row.specs_json || '{}'),
    description: row.description
  };
}

// ==================== AUTH ROUTES ====================
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, phone = '', city = 'Mumbai', pincode = '400091' } = req.body;
    if (!name || !email || !password || password.length < 6) {
      return res.status(400).json({ error: 'Name, valid email, and password (min 6 chars) are required.' });
    }
    const existing = await get('SELECT id FROM users WHERE email = ?', [email.toLowerCase().trim()]);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const result = await run(
      'INSERT INTO users (name, email, password_hash, phone, city, pincode) VALUES (?, ?, ?, ?, ?, ?)',
      [name.trim(), email.toLowerCase().trim(), passwordHash, phone.trim(), city.trim(), pincode.trim()]
    );
    const user = { id: result.id, name: name.trim(), email: email.toLowerCase().trim(), phone, city, pincode };
    const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user });
  } catch (err) {
    res.status(500).json({ error: 'Registration failed', details: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }
    const row = await get('SELECT * FROM users WHERE email = ?', [email.toLowerCase().trim()]);
    if (!row) return res.status(401).json({ error: 'Invalid email or password.' });

    const valid = await bcrypt.compare(password, row.password_hash);
    if (!valid) return res.status(401).json({ error: 'Invalid email or password.' });

    const user = { id: row.id, name: row.name, email: row.email, phone: row.phone, city: row.city, pincode: row.pincode };
    const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ error: 'Login failed', details: err.message });
  }
});

app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const user = await get('SELECT id, name, email, phone, city, pincode, created_at FROM users WHERE id = ?', [req.user.id]);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load profile' });
  }
});

// ==================== PRODUCT ROUTES ====================
app.get('/api/products', async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice, minRating, brand, assured, sort } = req.query;
    const clauses = [];
    const params = [];

    if (category && category !== 'All') {
      clauses.push('category = ?');
      params.push(category);
    }
    if (search) {
      clauses.push('(LOWER(title) LIKE ? OR LOWER(brand) LIKE ? OR LOWER(category) LIKE ? OR LOWER(description) LIKE ?)');
      const q = `%${search.toLowerCase()}%`;
      params.push(q, q, q, q);
    }
    if (minPrice) {
      clauses.push('price >= ?');
      params.push(Number(minPrice));
    }
    if (maxPrice) {
      clauses.push('price <= ?');
      params.push(Number(maxPrice));
    }
    if (minRating) {
      clauses.push('rating >= ?');
      params.push(Number(minRating));
    }
    if (brand) {
      clauses.push('brand = ?');
      params.push(brand);
    }
    if (assured === 'true') {
      clauses.push('assured = 1');
    }

    let orderSql = 'ORDER BY review_count DESC';
    if (sort === 'price_asc') orderSql = 'ORDER BY price ASC';
    else if (sort === 'price_desc') orderSql = 'ORDER BY price DESC';
    else if (sort === 'rating') orderSql = 'ORDER BY rating DESC, review_count DESC';
    else if (sort === 'discount') orderSql = 'ORDER BY ((mrp - price) * 1.0 / mrp) DESC';

    const whereSql = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(200, Math.max(1, Number(req.query.limit) || 24));
    const offset = (page - 1) * limit;
    const countRow = await get(`SELECT COUNT(*) as total FROM products ${whereSql}`, params);
    const total = countRow ? countRow.total : 0;
    const rows = await all(`SELECT * FROM products ${whereSql} ${orderSql} LIMIT ? OFFSET ?`, [...params, limit, offset]);
    res.json({
      products: rows.map(hydrateProduct),
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit))
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load products', details: err.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const row = await get('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (!row) return res.status(404).json({ error: 'Product not found' });
    const reviews = await all('SELECT * FROM reviews WHERE product_id = ? ORDER BY created_at DESC', [req.params.id]);
    res.json({ product: hydrateProduct(row), reviews });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load product details' });
  }
});

app.post('/api/products/:id/reviews', authenticateToken, async (req, res) => {
  try {
    const { rating, title, comment } = req.body;
    const productId = Number(req.params.id);
    if (!rating || rating < 1 || rating > 5 || !title || !comment) {
      return res.status(400).json({ error: 'Rating (1-5), title, and comment are required.' });
    }
    await run(
      'INSERT INTO reviews (product_id, user_name, rating, title, comment, verified) VALUES (?, ?, ?, ?, ?, 1)',
      [productId, req.user.name, Number(rating), title.trim(), comment.trim()]
    );
    await run('UPDATE products SET review_count = review_count + 1 WHERE id = ?', [productId]);
    const reviews = await all('SELECT * FROM reviews WHERE product_id = ? ORDER BY created_at DESC', [productId]);
    res.status(201).json({ reviews });
  } catch (err) {
    res.status(500).json({ error: 'Failed to post review' });
  }
});

// ==================== CART ROUTES ====================
app.get('/api/cart', authenticateToken, async (req, res) => {
  try {
    const items = await all(
      `SELECT c.id as cart_item_id, c.quantity, c.variant, p.*
       FROM cart_items c
       JOIN products p ON p.id = c.product_id
       WHERE c.user_id = ?
       ORDER BY c.created_at DESC`,
      [req.user.id]
    );
    res.json({
      items: items.map((row) => ({
        cartItemId: row.cart_item_id,
        quantity: row.quantity,
        variant: row.variant,
        product: hydrateProduct(row)
      }))
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

app.post('/api/cart', authenticateToken, async (req, res) => {
  try {
    const { productId, variant = 'Standard', quantity = 1 } = req.body;
    const existing = await get(
      'SELECT * FROM cart_items WHERE user_id = ? AND product_id = ? AND variant = ?',
      [req.user.id, productId, variant]
    );
    if (existing) {
      await run('UPDATE cart_items SET quantity = quantity + ? WHERE id = ?', [Number(quantity), existing.id]);
    } else {
      await run(
        'INSERT INTO cart_items (user_id, product_id, variant, quantity) VALUES (?, ?, ?, ?)',
        [req.user.id, productId, variant, Number(quantity)]
      );
    }
    res.status(201).json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update cart' });
  }
});

app.put('/api/cart/:cartItemId', authenticateToken, async (req, res) => {
  try {
    const qty = Number(req.body.quantity);
    if (qty <= 0) {
      await run('DELETE FROM cart_items WHERE id = ? AND user_id = ?', [req.params.cartItemId, req.user.id]);
    } else {
      await run('UPDATE cart_items SET quantity = ? WHERE id = ? AND user_id = ?', [qty, req.params.cartItemId, req.user.id]);
    }
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update quantity' });
  }
});

app.delete('/api/cart/:cartItemId', authenticateToken, async (req, res) => {
  try {
    await run('DELETE FROM cart_items WHERE id = ? AND user_id = ?', [req.params.cartItemId, req.user.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to remove item' });
  }
});

// ==================== ORDER ROUTES ====================
const COUPONS = {
  CODEALPHA10: { type: 'percent', value: 10, maxDiscount: 5000 },
  FESTIVE500: { type: 'flat', value: 500, minSubtotal: 2500 },
  WELCOME20: { type: 'percent', value: 20, maxDiscount: 3000 }
};

app.post('/api/orders', authenticateToken, async (req, res) => {
  try {
    const { items, shipping, paymentMethod = 'UPI', couponCode = '' } = req.body;
    if (!items || !items.length) {
      return res.status(400).json({ error: 'Cart is empty.' });
    }
    if (!shipping || !shipping.name || !shipping.address || !shipping.city || !shipping.pincode) {
      return res.status(400).json({ error: 'Complete shipping address is required.' });
    }

    let subtotal = 0;
    const resolvedItems = [];
    for (const item of items) {
      const product = await get('SELECT * FROM products WHERE id = ?', [item.productId]);
      if (!product) return res.status(404).json({ error: `Product #${item.productId} not found.` });
      const qty = Math.max(1, Number(item.quantity || 1));
      subtotal += product.price * qty;
      resolvedItems.push({
        productId: product.id,
        title: product.title,
        variant: item.variant || 'Standard',
        price: product.price,
        quantity: qty,
        image: product.image
      });
    }

    let discount = 0;
    const code = couponCode.toUpperCase().trim();
    if (COUPONS[code]) {
      const c = COUPONS[code];
      if (c.type === 'percent') {
        discount = Math.min(Math.round((subtotal * c.value) / 100), c.maxDiscount);
      } else if (!c.minSubtotal || subtotal >= c.minSubtotal) {
        discount = c.value;
      }
    }

    const deliveryFee = subtotal >= 499 ? 0 : 49;
    const total = Math.max(0, subtotal - discount + deliveryFee);
    const orderNumber = `SK-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    const orderResult = await run(
      `INSERT INTO orders
        (order_number, user_id, status, payment_method, shipping_name, shipping_phone, shipping_address, shipping_city, shipping_pincode, coupon_code, subtotal, discount, delivery_fee, total)
       VALUES (?, ?, 'Confirmed', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderNumber,
        req.user.id,
        paymentMethod,
        shipping.name.trim(),
        (shipping.phone || '').trim(),
        shipping.address.trim(),
        shipping.city.trim(),
        shipping.pincode.trim(),
        code,
        subtotal,
        discount,
        deliveryFee,
        total
      ]
    );

    for (const item of resolvedItems) {
      await run(
        `INSERT INTO order_items (order_id, product_id, title, variant, price, quantity, image)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [orderResult.id, item.productId, item.title, item.variant, item.price, item.quantity, item.image]
      );
      await run('UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?', [item.quantity, item.productId]);
    }

    await run('DELETE FROM cart_items WHERE user_id = ?', [req.user.id]);

    res.status(201).json({
      order: {
        id: orderResult.id,
        orderNumber,
        status: 'Confirmed',
        paymentMethod,
        shipping,
        couponCode: code,
        subtotal,
        discount,
        deliveryFee,
        total,
        items: resolvedItems,
        createdAt: new Date().toISOString()
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Order placement failed', details: err.message });
  }
});

app.get('/api/orders', authenticateToken, async (req, res) => {
  try {
    const orders = await all('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]);
    const fullOrders = [];
    for (const o of orders) {
      const items = await all('SELECT * FROM order_items WHERE order_id = ?', [o.id]);
      fullOrders.push({
        id: o.id,
        orderNumber: o.order_number,
        status: o.status,
        paymentMethod: o.payment_method,
        shipping: {
          name: o.shipping_name,
          phone: o.shipping_phone,
          address: o.shipping_address,
          city: o.shipping_city,
          pincode: o.shipping_pincode
        },
        couponCode: o.coupon_code,
        subtotal: o.subtotal,
        discount: o.discount,
        deliveryFee: o.delivery_fee,
        total: o.total,
        createdAt: o.created_at,
        items
      });
    }
    res.json({ orders: fullOrders });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load orders' });
  }
});

app.patch('/api/orders/:id/cancel', authenticateToken, async (req, res) => {
  try {
    const order = await get('SELECT * FROM orders WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    if (order.status === 'Delivered') {
      return res.status(400).json({ error: 'Delivered orders cannot be cancelled.' });
    }
    await run("UPDATE orders SET status = 'Cancelled' WHERE id = ?", [order.id]);
    res.json({ ok: true, status: 'Cancelled' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to cancel order' });
  }
});

// Fallback to frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`ShopKart E-Commerce Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database init failed:', err);
    process.exit(1);
  });
