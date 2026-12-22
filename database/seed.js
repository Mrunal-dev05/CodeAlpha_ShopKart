const bcrypt = require('bcryptjs');
const { initDb, run, get } = require('./db');
const { CATALOG_PRODUCTS, INITIAL_REVIEWS } = require('./catalogData');

async function seed() {
  await initDb();
  console.log('Initialized SQLite schema.');

  // Seed products
  for (const p of CATALOG_PRODUCTS) {
    await run(
      `INSERT OR REPLACE INTO products
        (id, title, brand, category, price, mrp, rating, review_count, assured, deal_tag, delivery_text, stock, seller, image, variants_json, highlights_json, specs_json, description)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        p.id,
        p.title,
        p.brand,
        p.category,
        p.price,
        p.mrp,
        p.rating,
        p.reviewCount,
        p.assured ? 1 : 0,
        p.dealTag,
        p.deliveryText,
        p.stock,
        p.seller,
        p.image,
        JSON.stringify(p.variants),
        JSON.stringify(p.highlights),
        JSON.stringify(p.specs),
        p.description
      ]
    );
  }
  console.log(`Seeded ${CATALOG_PRODUCTS.length} products.`);

  // Seed initial reviews if empty
  const reviewRow = await get('SELECT COUNT(*) as count FROM reviews');
  if (!reviewRow || reviewRow.count === 0) {
    for (const r of INITIAL_REVIEWS) {
      await run(
        `INSERT INTO reviews (product_id, user_name, rating, title, comment, verified)
         VALUES (?, ?, ?, ?, ?, 1)`,
        [r.product_id, r.user_name, r.rating, r.title, r.comment]
      );
    }
    console.log(`Seeded ${INITIAL_REVIEWS.length} verified customer reviews.`);
  }

  // Seed demo user
  const existingUser = await get('SELECT id FROM users WHERE email = ?', ['demo@shopkart.in']);
  if (!existingUser) {
    const hash = await bcrypt.hash('CodeAlpha@123', 10);
    await run(
      `INSERT INTO users (name, email, password_hash, phone, city, pincode)
       VALUES (?, ?, ?, ?, ?, ?)`,
      ['Aarav Patel', 'demo@shopkart.in', hash, '9820112233', 'Mumbai', '400091']
    );
    console.log('Seeded demo user: demo@shopkart.in / CodeAlpha@123');
  }

  console.log('Database seeding complete!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
