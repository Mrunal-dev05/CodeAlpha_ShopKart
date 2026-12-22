'use strict';

const crypto = require('node:crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { get, put } = require('@vercel/blob');
const { CATALOG_PRODUCTS } = require('../database/catalogData');

const PRIVATE_ACCESS = 'private';
const CATALOG_PATH = 'shopkart/catalog-v1.json';
const DEMO_EMAIL = 'demo@shopkart.in';
const DEMO_PASSWORD = 'CodeAlpha@123';
const DEMO_USER = {
  id: 'shopkart-demo-account',
  name: 'Aarav Patel',
  email: DEMO_EMAIL,
  phone: '9820112233',
  city: 'Mumbai',
  pincode: '400091'
};
const COUPONS = {
  CODEALPHA10: { type: 'percent', value: 10, maxDiscount: 5000 },
  FESTIVE500: { type: 'flat', value: 500, minSubtotal: 2500 },
  WELCOME20: { type: 'percent', value: 20, maxDiscount: 3000 }
};

function send(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  const chunks = [];
  for await (const chunk of req) chunks.push(Buffer.from(chunk));
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function requireSecrets() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) throw new Error('Persistent storage is not configured.');
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new Error('Authentication signing is not configured.');
}

async function readJson(pathname, fallback) {
  requireSecrets();
  const result = await get(pathname, {
    access: PRIVATE_ACCESS,
    token: process.env.BLOB_READ_WRITE_TOKEN,
    useCache: false
  });
  if (!result || result.statusCode !== 200 || !result.stream) return fallback;
  const raw = await new Response(result.stream).text();
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error('Stored ShopKart data is invalid JSON: ' + pathname);
  }
}

async function writeJson(pathname, value) {
  requireSecrets();
  await put(pathname, JSON.stringify(value), {
    access: PRIVATE_ACCESS,
    token: process.env.BLOB_READ_WRITE_TOKEN,
    allowOverwrite: true,
    addRandomSuffix: false,
    contentType: 'application/json',
    cacheControlMaxAge: 60
  });
}

function userPath(email) {
  const digest = crypto.createHash('sha256').update(email).digest('hex');
  return 'shopkart/users/' + digest + '.json';
}

function accountPath(userId) {
  return 'shopkart/accounts/' + userId + '.json';
}

function defaultAccountData() {
  return {
    cart: [],
    savedForLater: [],
    wishlist: [],
    appliedCoupon: '',
    savedAddress: null,
    orders: [],
    location: { city: '', pincode: '' }
  };
}

function cleanShippingAddress(value) {
  if (!value || typeof value !== 'object') return null;
  const addressLine1 = String(value.addressLine1 || value.address || '').trim().slice(0, 180);
  const addressLine2 = String(value.addressLine2 || '').trim().slice(0, 180);
  const landmark = String(value.landmark || '').trim().slice(0, 120);
  const city = String(value.city || '').trim().slice(0, 80);
  const state = String(value.state || '').trim().slice(0, 80);
  const pincode = String(value.pincode || '').trim();
  const phone = String(value.phone || '').replace(/\D/g, '').slice(0, 10);
  const name = String(value.name || '').trim().slice(0, 80);
  const address = [addressLine1, addressLine2, landmark].filter(Boolean).join(', ');
  return {
    name, phone, address,
    addressLine1, addressLine2, landmark,
    city, state, pincode, country: 'India'
  };
}

function cleanCart(items) {
  if (!Array.isArray(items)) return [];
  return items.slice(0, 100).map((item) => ({
    productId: Number(item.productId),
    variant: String(item.variant || 'Standard').slice(0, 100),
    quantity: Math.max(1, Math.min(99, Math.floor(Number(item.quantity) || 1)))
  })).filter((item) => Number.isSafeInteger(item.productId) && item.productId > 0);
}

function issueToken(user) {
  const key = process.env.JWT_SECRET;
  if (!key || key.length < 32) throw new Error('Authentication signing key is not configured.');
  return jwt.sign({ sub: user.id, email: user.email, name: user.name }, key, { expiresIn: '7d', issuer: 'shopkart' });
}

function authenticate(req) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return null;
  const key = process.env.JWT_SECRET;
  if (!key || key.length < 32) return null;
  try {
    return jwt.verify(header.slice(7), key, { issuer: 'shopkart' });
  } catch {
    return null;
  }
}

function requireAuth(req, res) {
  const claims = authenticate(req);
  if (!claims || !claims.sub) {
    send(res, 401, { error: 'Please sign in again to continue.' });
    return null;
  }
  return claims;
}

function categoryForDummyJson(category) {
  const value = String(category || '').toLowerCase();
  if (['smartphones'].includes(value)) return 'Smartphones';
  if (['tablets', 'laptops'].includes(value)) return 'Laptops & Tablets';
  if (['mens-shirts', 'mens-shoes', 'mens-watches', 'womens-dresses', 'womens-shoes', 'womens-watches', 'womens-bags', 'womens-jewellery', 'tops', 'sunglasses'].includes(value)) return 'Fashion & Footwear';
  if (['beauty', 'fragrances', 'skin-care'].includes(value)) return 'Beauty & Personal Care';
  if (['furniture', 'home-decoration', 'kitchen-accessories'].includes(value)) return 'Home Appliances';
  if (['groceries'].includes(value)) return 'Home & Kitchen';
  if (['sports-accessories', 'vehicle', 'motorcycle', 'lighting', 'mobile-accessories'].includes(value)) return 'Accessories & Smart Home';
  return 'Accessories & Smart Home';
}

async function buildInitialCatalog() {
  const products = CATALOG_PRODUCTS.map((product) => ({ ...product }));
  const ids = new Set(products.map((product) => product.id));
  try {
    const response = await fetch('https://dummyjson.com/products?limit=0', {
      signal: AbortSignal.timeout(6500)
    });
    if (response.ok) {
      const data = await response.json();
      for (const item of (Array.isArray(data.products) ? data.products : [])) {
        const id = 1000 + Number(item.id);
        if (ids.has(id)) continue;
        const price = Math.max(99, Math.round(Number(item.price || 10) * 85));
        const discount = Math.min(85, Math.max(5, Math.round(Number(item.discountPercentage || 12))));
        const mrp = Math.max(price, Math.round(price / (1 - discount / 100)));
        const image = item.thumbnail || (Array.isArray(item.images) && item.images[0]) || '/images/hero-tech.jpg';
        products.push({
          id,
          title: String(item.title || 'Marketplace Product'),
          brand: String(item.brand || 'ShopKart Select'),
          category: categoryForDummyJson(item.category),
          price,
          mrp,
          rating: Number(Number(item.rating || 4.2).toFixed(1)),
          reviewCount: Math.max(0, Number(item.reviews && item.reviews.length || 0)),
          assured: Number(item.rating || 4) >= 3.8,
          dealTag: discount >= 15 ? discount + '% Off' : 'Live Deal',
          deliveryText: price >= 499 ? 'Free delivery by Tomorrow' : 'Fast delivery by Tomorrow',
          stock: Math.max(0, Number(item.stock || 20)),
          seller: String(item.brand || 'Marketplace') + ' Marketplace Seller',
          image,
          variants: ['Standard'],
          highlights: [String(item.description || 'Marketplace product listing')],
          specs: { Brand: String(item.brand || 'ShopKart Select'), Category: String(item.category || 'General') },
          description: String(item.description || '')
        });
        ids.add(id);
      }
    }
  } catch {
    // The curated catalogue remains available when the external catalogue is unavailable.
  }
  return products;
}

function buildExpandedCatalog(existing) {
  const categories = [
    { name: 'Smartphones', brands: ['Samsung', 'Apple', 'OnePlus', 'Xiaomi', 'Google', 'Motorola', 'Nothing', 'Vivo', 'OPPO', 'Realme'], items: ['5G Smartphone', 'Camera Phone', 'Performance Phone', 'Foldable Smartphone', 'Budget 5G Phone'], base: 8999, image: '/images/cat-phone.jpg' },
    { name: 'Laptops & Tablets', brands: ['Apple', 'HP', 'Dell', 'Lenovo', 'ASUS', 'Acer', 'MSI', 'Microsoft', 'Samsung'], items: ['Laptop', 'Ultrabook', 'Gaming Laptop', '2-in-1 Laptop', 'Android Tablet', 'Creator Laptop'], base: 24999, image: '/images/cat-laptop.jpg' },
    { name: 'Audio & Wearables', brands: ['Sony', 'boAt', 'JBL', 'Apple', 'Samsung', 'Noise', 'Bose', 'Sennheiser', 'OnePlus'], items: ['Wireless Earbuds', 'Bluetooth Headphones', 'Smartwatch', 'Bluetooth Speaker', 'Neckband'], base: 799, image: '/images/cat-audio.jpg' },
    { name: 'Fashion & Footwear', brands: ['Nike', 'Adidas', 'Puma', 'Levi’s', 'H&M', 'Zara', 'U.S. Polo Assn.', 'Bata', 'Skechers'], items: ['Casual Sneakers', 'Running Shoes', 'Cotton T-Shirt', 'Denim Jeans', 'Everyday Backpack', 'Formal Shirt'], base: 499, image: '/images/cat-fashion.jpg' },
    { name: 'Home Appliances', brands: ['LG', 'Samsung', 'Whirlpool', 'Philips', 'Bosch', 'IFB', 'Havells', 'Prestige'], items: ['Air Fryer', 'Mixer Grinder', 'Washing Machine', 'Refrigerator', 'Vacuum Cleaner', 'Air Purifier'], base: 1299, image: '/images/cat-home.jpg' },
    { name: 'Home & Kitchen', brands: ['Prestige', 'Milton', 'Cello', 'Borosil', 'IKEA', 'Pigeon', 'Wonderchef'], items: ['Cookware Set', 'Water Bottle', 'Storage Container Set', 'Dinner Set', 'Kitchen Organizer'], base: 199, image: '/images/cat-home.jpg' },
    { name: 'Beauty & Personal Care', brands: ['Nivea', 'Cetaphil', 'Mamaearth', 'Minimalist', 'Lakme', 'Maybelline', 'The Ordinary'], items: ['Skin Care Kit', 'Face Cleanser', 'Moisturizer', 'Hair Dryer', 'Beauty Essentials Set'], base: 149, image: '/images/cat-beauty.jpg' },
    { name: 'Gaming & Cameras', brands: ['Sony', 'Canon', 'Nikon', 'Fujifilm', 'Logitech', 'Razer', 'Corsair', 'Xbox'], items: ['Mirrorless Camera', 'Gaming Controller', 'Mechanical Keyboard', 'Gaming Mouse', 'Action Camera'], base: 1499, image: '/images/cat-gaming.jpg' },
    { name: 'Sports & Fitness', brands: ['Decathlon', 'Nike', 'Adidas', 'Yonex', 'Cosco', 'Fitbit', 'Boldfit'], items: ['Yoga Mat', 'Dumbbell Set', 'Cricket Kit', 'Badminton Racket', 'Fitness Band'], base: 299, image: '/images/cat-sports.jpg' },
    { name: 'Books & Stationery', brands: ['Penguin', 'HarperCollins', 'Classmate', 'Reynolds', 'Faber-Castell', 'HP'], items: ['Bestselling Book', 'Notebook Set', 'Study Planner', 'Pen Gift Set', 'Desk Organizer'], base: 99, image: '/images/cat-books.jpg' }
  ];
  const products = [];
  for (let i = 0; i < 5000; i++) {
    const group = categories[i % categories.length];
    const brand = group.brands[Math.floor(i / categories.length) % group.brands.length];
    const item = group.items[Math.floor(i / (categories.length * group.brands.length)) % group.items.length];
    const variant = (Math.floor(i / 7) % 90) + 1;
    const price = group.base + ((i * 7919) % Math.max(3000, group.base * 4));
    const discount = 5 + ((i * 13) % 56);
    const mrp = Math.round(price / (1 - discount / 100));
    products.push({
      id: 50000 + i,
      title: brand + ' ' + item + ' ' + ['Series', 'Edition', 'Collection', 'Plus', 'Pro'][i % 5] + ' ' + variant,
      brand,
      category: group.name,
      price,
      mrp,
      rating: Number((3.5 + ((i * 17) % 16) / 10).toFixed(1)),
      reviewCount: (i * 37) % 12000 + 12,
      assured: i % 5 !== 0,
      dealTag: discount >= 35 ? discount + '% Off' : (i % 3 === 0 ? 'Bestseller' : 'Great Value'),
      deliveryText: price >= 499 ? 'Free delivery in 2 days' : 'Fast delivery',
      stock: (i * 11) % 80 + 1,
      seller: brand + ' Marketplace Seller',
      image: group.image,
      variants: ['Standard', 'Black', 'Blue'],
      highlights: ['Everyday value from ' + brand, 'Quality checked marketplace listing', 'Easy returns on eligible items'],
      specs: { Brand: brand, Category: group.name, Edition: String(variant) },
      description: brand + ' ' + item.toLowerCase() + ' designed for everyday use. Explore features, value and convenient delivery with ShopKart.'
    });
  }
  const ids = new Set(existing.map((p) => Number(p.id)));
  return existing.concat(products.filter((p) => !ids.has(p.id)));
}

async function getCatalog() {
  const stored = await readJson(CATALOG_PATH, null);
  if (Array.isArray(stored) && stored.length) {
    if (stored.length >= 5000) return stored;
    const expanded = buildExpandedCatalog(stored);
    await writeJson(CATALOG_PATH, expanded);
    return expanded;
  }
  const initial = await buildInitialCatalog();
  const expanded = buildExpandedCatalog(initial);
  await writeJson(CATALOG_PATH, expanded);
  return expanded;
}

function safeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone || '',
    city: user.city || '',
    pincode: user.pincode || ''
  };
}

async function handleRegister(body, res) {
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  const phone = String(body.phone || '').trim();
  const city = String(body.city || '').trim();
  const pincode = String(body.pincode || '').trim();

  if (name.length < 2 || name.length > 80) return send(res, 400, { error: 'Enter a name between 2 and 80 characters.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(res, 400, { error: 'Enter a valid email address.' });
  if (password.length < 8 || password.length > 72) return send(res, 400, { error: 'Password must be at least 8 characters.' });
  if (pincode && !/^\d{6}$/.test(pincode)) return send(res, 400, { error: 'Enter a valid 6-digit pincode.' });

  const pathname = userPath(email);
  const existing = await readJson(pathname, null);
  if (existing) return send(res, 409, { error: 'An account with this email already exists. Please sign in.' });

  const user = {
    id: crypto.randomUUID(),
    name,
    email,
    phone,
    city,
    pincode,
    passwordHash: await bcrypt.hash(password, 12),
    createdAt: new Date().toISOString()
  };
  await writeJson(pathname, user);
  await writeJson(accountPath(user.id), defaultAccountData());
  const publicUser = safeUser(user);
  return send(res, 201, { token: issueToken(publicUser), user: publicUser });
}

async function handleLogin(body, res) {
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  if (!email || !password) return send(res, 400, { error: 'Email and password are required.' });

  let user;
  if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
    user = DEMO_USER;
    const data = await readJson(accountPath(user.id), null);
    if (!data) await writeJson(accountPath(user.id), defaultAccountData());
  } else {
    const stored = await readJson(userPath(email), null);
    if (!stored || !stored.passwordHash || !(await bcrypt.compare(password, stored.passwordHash))) {
      return send(res, 401, { error: 'Invalid email or password.' });
    }
    user = safeUser(stored);
    const data = await readJson(accountPath(user.id), null);
    if (!data) await writeJson(accountPath(user.id), defaultAccountData());
  }

  const publicUser = safeUser(user);
  return send(res, 200, { token: issueToken(publicUser), user: publicUser });
}

async function getAccount(userId) {
  return (await readJson(accountPath(userId), null)) || defaultAccountData();
}

async function handleAccount(req, res, claims, method) {
  const pathname = accountPath(claims.sub);
  const current = await getAccount(claims.sub);
  if (method === 'GET') return send(res, 200, { data: current });
  if (method !== 'PUT') return send(res, 405, { error: 'Method not allowed.' });

  const body = await readBody(req);
  const next = {
    ...current,
    cart: cleanCart(body.cart),
    savedForLater: cleanCart(body.savedForLater),
    wishlist: Array.isArray(body.wishlist) ? [...new Set(body.wishlist.map(Number).filter((id) => Number.isSafeInteger(id) && id > 0))].slice(0, 200) : [],
    appliedCoupon: COUPONS[String(body.appliedCoupon || '').toUpperCase()] ? String(body.appliedCoupon).toUpperCase() : '',
    savedAddress: Object.prototype.hasOwnProperty.call(body, 'savedAddress')
      ? cleanShippingAddress(body.savedAddress)
      : (current.savedAddress || null),
    location: {
      city: String(body.location && body.location.city || (current.location && current.location.city) || '').slice(0, 80),
      pincode: /^\d{6}$/.test(String(body.location && body.location.pincode || (current.location && current.location.pincode) || ''))
        ? String(body.location && body.location.pincode || current.location.pincode)
        : ''
    }
  };
  await writeJson(pathname, next);
  return send(res, 200, { ok: true });
}

async function handleOrders(req, res, claims, method, orderId) {
  const data = await getAccount(claims.sub);
  if (method === 'GET') return send(res, 200, { orders: data.orders || [] });

  if (method === 'POST' && !orderId) {
    const body = await readBody(req);
    const shippingInput = body.shipping || {};
    const items = cleanCart(body.items);
    const allowedMethods = ['UPI / GPay / PhonePe', 'Credit / Debit Card', 'Net Banking', 'Cash on Delivery'];
    const paymentMethod = String(body.paymentMethod || 'UPI / GPay / PhonePe');
    const shipping = cleanShippingAddress(shippingInput);
    if (!items.length) return send(res, 400, { error: 'Your cart is empty.' });
    if (!shipping || !shipping.name || !shipping.addressLine1 || !shipping.city || !shipping.state || !/^\d{6}$/.test(shipping.pincode)) {
      return send(res, 400, { error: 'Enter your full name, street address, city, state and valid 6-digit pincode.' });
    }
    if (!/^\d{10}$/.test(shipping.phone)) return send(res, 400, { error: 'Enter a valid 10-digit mobile number.' });
    if (!allowedMethods.includes(paymentMethod)) return send(res, 400, { error: 'Select a valid payment method.' });

    const catalog = await getCatalog();
    const byId = new Map(catalog.map((product) => [Number(product.id), product]));
    const resolvedItems = [];
    let subtotal = 0;
    for (const item of items) {
      const product = byId.get(Number(item.productId));
      if (!product) return send(res, 400, { error: 'One or more products are no longer available. Refresh the catalogue and try again.' });
      const qty = Math.max(1, Math.min(99, Number(item.quantity) || 1));
      const price = Math.max(0, Math.round(Number(product.price) || 0));
      subtotal += price * qty;
      resolvedItems.push({
        productId: product.id,
        title: product.title,
        variant: item.variant || 'Standard',
        price,
        quantity: qty,
        image: product.image
      });
    }

    const couponCode = String(body.couponCode || '').toUpperCase().trim();
    const coupon = COUPONS[couponCode];
    let discount = 0;
    if (coupon && coupon.type === 'percent') discount = Math.min(Math.round(subtotal * coupon.value / 100), coupon.maxDiscount);
    if (coupon && coupon.type === 'flat' && subtotal >= coupon.minSubtotal) discount = coupon.value;
    const deliveryFee = subtotal >= 499 ? 0 : 49;
    const total = Math.max(0, subtotal - discount + deliveryFee);
    const orderNumber = 'SK-' + new Date().getFullYear() + '-' + String(crypto.randomInt(100000, 1000000));
    const order = {
      id: crypto.randomUUID(),
      orderNumber,
      status: 'Confirmed',
      paymentMethod,
      shipping,
      subtotal,
      discount,
      deliveryFee,
      total,
      couponCode: coupon ? couponCode : '',
      createdAt: new Date().toISOString(),
      items: resolvedItems
    };
    data.orders = [order, ...(data.orders || [])].slice(0, 100);
    data.savedAddress = shipping;
    data.cart = [];
    data.savedForLater = [];
    data.appliedCoupon = '';
    await writeJson(accountPath(claims.sub), data);
    return send(res, 201, { order, orders: data.orders, message: 'Demo order created. No real payment has been collected.' });
  }

  if (method === 'PATCH' && orderId) {
    const order = (data.orders || []).find((item) => item.id === orderId || item.orderNumber === orderId);
    if (!order) return send(res, 404, { error: 'Order not found.' });
    if (order.status === 'Delivered' || order.status === 'Cancelled') {
      return send(res, 400, { error: 'This order can no longer be cancelled.' });
    }
    order.status = 'Cancelled';
    await writeJson(accountPath(claims.sub), data);
    return send(res, 200, { ok: true, order, orders: data.orders });
  }
  return send(res, 405, { error: 'Method not allowed.' });
}

async function handleReviews(req, res, claims, method, productId) {
  const pathname = 'shopkart/reviews/' + productId + '.json';
  const reviews = (await readJson(pathname, [])) || [];
  if (method === 'GET') return send(res, 200, { reviews });
  if (method !== 'POST') return send(res, 405, { error: 'Method not allowed.' });

  const body = await readBody(req);
  const rating = Number(body.rating);
  const title = String(body.title || '').trim();
  const comment = String(body.comment || '').trim();
  if (!Number.isInteger(rating) || rating < 1 || rating > 5 || !title || title.length > 120 || !comment || comment.length > 1200) {
    return send(res, 400, { error: 'Enter a 1–5 star rating, a short title and a review under 1,200 characters.' });
  }
  const review = {
    id: crypto.randomUUID(),
    userName: String(claims.name || 'ShopKart customer'),
    rating,
    title,
    comment,
    date: new Date().toISOString().slice(0, 10),
    verified: false
  };
  await writeJson(pathname, [review, ...reviews].slice(0, 500));
  return send(res, 201, { review, reviews: [review, ...reviews].slice(0, 500) });
}

module.exports = async function handler(req, res) {
  try {
    const url = new URL(req.url || '/', 'https://shopkart.local');
    const parts = url.pathname.replace(/^\/api\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    const method = String(req.method || 'GET').toUpperCase();

    if (parts[0] === 'health' && method === 'GET') {
      const catalog = await getCatalog();
      return send(res, 200, {
        status: 'ok',
        storage: 'private-vercel-blob',
        storageConfigured: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
        authenticationConfigured: Boolean(process.env.JWT_SECRET && process.env.JWT_SECRET.length >= 32),
        productCount: catalog.length,
        timestamp: new Date().toISOString()
      });
    }

    if (parts[0] === 'products' && method === 'GET' && parts.length === 1) {
      const catalog = await getCatalog();
      const params = url.searchParams;
      let filtered = catalog.slice();
      const category = params.get('category');
      const search = (params.get('search') || '').toLowerCase();
      if (category && category !== 'All') filtered = filtered.filter((p) => p.category === category);
      if (search) filtered = filtered.filter((p) => [p.title, p.brand, p.category, p.description].join(' ').toLowerCase().includes(search));
      if (params.has('minPrice')) filtered = filtered.filter((p) => Number(p.price) >= Number(params.get('minPrice')));
      if (params.has('maxPrice')) filtered = filtered.filter((p) => Number(p.price) <= Number(params.get('maxPrice')));
      if (params.has('minRating')) filtered = filtered.filter((p) => Number(p.rating) >= Number(params.get('minRating')));
      if (params.get('assured') === 'true') filtered = filtered.filter((p) => Boolean(p.assured));
      const sort = params.get('sort');
      if (sort === 'price_asc') filtered.sort((a, b) => a.price - b.price);
      else if (sort === 'price_desc') filtered.sort((a, b) => b.price - a.price);
      else if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
      else if (sort === 'discount') filtered.sort((a, b) => ((b.mrp - b.price) / Math.max(1, b.mrp)) - ((a.mrp - a.price) / Math.max(1, a.mrp)));
      const page = Math.max(1, Number(params.get('page')) || 1);
      const limit = Math.max(1, Math.min(500, Number(params.get('limit')) || 250));
      const start = (page - 1) * limit;
      return send(res, 200, {
        products: filtered.slice(start, start + limit),
        total: filtered.length,
        page,
        limit,
        totalPages: Math.max(1, Math.ceil(filtered.length / limit))
      });
    }

    if (parts[0] === 'products' && parts.length === 3 && parts[2] === 'reviews') {
      const productId = Number(parts[1]);
      if (!Number.isSafeInteger(productId) || productId <= 0) return send(res, 400, { error: 'Invalid product id.' });
      if (method === 'GET') return handleReviews(req, res, null, method, productId);
      const claims = requireAuth(req, res);
      if (!claims) return;
      return handleReviews(req, res, claims, method, productId);
    }

    if (parts[0] === 'auth' && parts[1] === 'register' && method === 'POST') {
      return handleRegister(await readBody(req), res);
    }
    if (parts[0] === 'auth' && parts[1] === 'login' && method === 'POST') {
      return handleLogin(await readBody(req), res);
    }

    if (parts[0] === 'account' && parts[1] === 'data') {
      const claims = requireAuth(req, res);
      if (!claims) return;
      return handleAccount(req, res, claims, method);
    }

    if (parts[0] === 'orders') {
      const claims = requireAuth(req, res);
      if (!claims) return;
      return handleOrders(req, res, claims, method, parts[1] || null);
    }

    return send(res, 404, { error: 'API route not found.' });
  } catch (error) {
    console.error('ShopKart API error:', error);
    return send(res, 500, { error: error.message || 'Unexpected server error.' });
  }
};
