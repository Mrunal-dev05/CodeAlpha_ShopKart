// database/seed_from_api.js
// Fetches the full DummyJSON catalog (194+ products), converts USD -> INR,
// saves catalogue.json, and inserts all items into the SQLite database.
const fs = require('fs');
const path = require('path');
const { initDb, run } = require('./db');

const USD_TO_INR = 85;

const DOMAIN_MAP = {
  smartphones: 'Smartphones',
  tablets: 'Laptops & Tablets',
  'mobile-accessories': 'Accessories & Smart Home',
  laptops: 'Laptops & Tablets',
  'mens-shirts': 'Fashion & Footwear',
  'mens-shoes': 'Fashion & Footwear',
  'mens-watches': 'Fashion & Footwear',
  'womens-dresses': 'Fashion & Footwear',
  'womens-shoes': 'Fashion & Footwear',
  'womens-watches': 'Fashion & Footwear',
  'womens-bags': 'Fashion & Footwear',
  'womens-jewellery': 'Fashion & Footwear',
  tops: 'Fashion & Footwear',
  sunglasses: 'Fashion & Footwear',
  beauty: 'Beauty & Personal Care',
  fragrances: 'Beauty & Personal Care',
  'skin-care': 'Beauty & Personal Care',
  furniture: 'Home & Furniture',
  'home-decoration': 'Home & Furniture',
  'kitchen-accessories': 'Home Appliances',
  groceries: 'Grocery',
  'sports-accessories': 'Sports & Fitness',
  motorcycle: 'Automotive',
  vehicle: 'Automotive'
};

async function seedFromDummyJson() {
  await initDb();
  console.log('Fetching live catalog from https://dummyjson.com/products?limit=0 ...');
  const res = await fetch('https://dummyjson.com/products?limit=0');
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching DummyJSON`);
  const { products } = await res.json();

  const formatted = products.map((p) => {
    const sellingPrice = Math.max(99, Math.round(p.price * USD_TO_INR));
    const discount = Math.min(85, Math.max(5, Math.round(p.discountPercentage || 12)));
    const mrp = Math.round(sellingPrice / (1 - discount / 100));
    const category = DOMAIN_MAP[p.category] || 'Accessories & Smart Home';

    return {
      id: 1000 + Number(p.id),
      title: p.title,
      brand: p.brand || 'ShopKart Select',
      category,
      subCategory: p.category,
      price: sellingPrice,
      mrp,
      rating: Number((p.rating || 4.2).toFixed(1)),
      reviewCount: Math.max(25, (p.reviews ? p.reviews.length : 3) * 140 + (p.id * 17) % 900),
      assured: (p.rating || 4) >= 3.8,
      dealTag: discount >= 15 ? `${discount}% Off` : 'Popular',
      deliveryText: sellingPrice >= 499 ? 'Free delivery by Tomorrow' : 'Delivery by Tomorrow',
      stock: p.stock || 20,
      seller: `${p.brand || 'RetailNet'} Authorized`,
      image: p.thumbnail || (p.images && p.images[0]) || '/images/cat-phone.jpg',
      variants: [p.category.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())],
      highlights: [
        p.warrantyInformation || '1 Year Standard Warranty',
        p.shippingInformation || 'Fast Express Dispatch',
        p.returnPolicy || '7 Days Easy Replacement',
        `SKU: ${p.sku || 'SK-' + p.id}`
      ],
      specs: {
        Brand: p.brand || 'ShopKart Select',
        Category: category,
        'Sub-Category': p.category,
        Availability: p.availabilityStatus || 'In Stock',
        Warranty: p.warrantyInformation || '1 Year Warranty'
      },
      description: p.description || ''
    };
  });

  const jsonPath = path.join(__dirname, 'catalogue.json');
  fs.writeFileSync(jsonPath, JSON.stringify(formatted, null, 2));

  for (const p of formatted) {
    await run(
      `INSERT OR REPLACE INTO products
        (id, title, brand, category, price, mrp, rating, review_count, assured, deal_tag, delivery_text, stock, seller, image, variants_json, highlights_json, specs_json, description)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        p.id, p.title, p.brand, p.category, p.price, p.mrp, p.rating, p.reviewCount,
        p.assured ? 1 : 0, p.dealTag, p.deliveryText, p.stock, p.seller, p.image,
        JSON.stringify(p.variants), JSON.stringify(p.highlights), JSON.stringify(p.specs), p.description
      ]
    );
  }

  console.log(`Saved ${formatted.length} DummyJSON products to database/catalogue.json and SQLite!`);
  process.exit(0);
}

seedFromDummyJson().catch((err) => {
  console.error('API seed failed:', err);
  process.exit(1);
});
