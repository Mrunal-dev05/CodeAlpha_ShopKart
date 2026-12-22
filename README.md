# ShopKart — Full-Stack E-Commerce Store (`CodeAlpha_EcommerceStore`)

A full-stack Flipkart & Amazon-inspired e-commerce web application built for **CodeAlpha Full Stack Development Internship — Task 1**.

## Features
- **Massive 32-Product Catalog** across 7 categories (Smartphones, Laptops & Tablets, Audio & Wearables, Fashion & Footwear, Home Appliances, Gaming & Cameras, Accessories & Smart Home) with INR (₹) pricing, MRP discounts, star ratings, bank offers, and Assured badges.
- **Live Search, Autocomplete & Multi-Facet Filtering** by category, brand, price range, minimum customer rating, Assured delivery, and sort order.
- **Full Product Details View** with variant selectors (color/storage/size), pincode delivery checker, technical specifications table, highlights, and verified customer reviews (including posting new reviews).
- **Shopping Cart & Coupon Engine** with quantity controls, Save for Later, promo codes (`CODEALPHA10`, `FESTIVE500`, `WELCOME20`), and live savings breakdown.
- **User Registration & Login** backed by `bcryptjs` password hashing and `JWT` authentication.
- **Order Processing & Tracking** with shipping form, payment options (UPI, Card, Net Banking, COD), order confirmation, and My Orders history with live status tracking & cancellation.
- **SQLite Relational Database** storing `users`, `products`, `reviews`, `cart_items`, `orders`, and `order_items`.

## Tech Stack
- **Frontend**: HTML5, CSS3 (Tailwind CSS), Vanilla JavaScript, Lucide Icons
- **Backend**: Node.js, Express.js, JWT, bcryptjs
- **Database**: SQLite3

## Quick Start
```bash
# 1. Install dependencies
npm install

# 2. Seed the SQLite database with 32 products, reviews & demo account
npm run seed

# 3. Start the full-stack server
npm start
```
Open `http://localhost:3000` in your browser.

### Demo Account
- **Email**: `demo@shopkart.in`
- **Password**: `CodeAlpha@123`

## REST API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new customer account |
| `POST` | `/api/auth/login` | Authenticate user and issue JWT |
| `GET` | `/api/auth/me` | Fetch logged-in user profile |
| `GET` | `/api/products` | List products with search, filter & sort query params |
| `GET` | `/api/products/:id` | Get full product details and reviews |
| `POST` | `/api/products/:id/reviews` | Post a new verified customer review (Auth) |
| `GET/POST` | `/api/cart` | Fetch or add items to database cart (Auth) |
| `PUT/DELETE` | `/api/cart/:cartItemId` | Update quantity or remove cart item (Auth) |
| `POST` | `/api/orders` | Place a new order with coupon & stock update (Auth) |
| `GET` | `/api/orders` | View customer order history (Auth) |
| `PATCH` | `/api/orders/:id/cancel` | Cancel an active order (Auth) |


## Scaling to 1,000–300,000+ Products
- **Instant Live DummyJSON API (194+ products with working CDN images & INR ₹ conversion):**
  ```bash
  npm run seed:api
  ```
- **Kaggle Amazon 300K CSV Importer:**
  Download `Amazon-Products.csv` from Kaggle and run:
  ```bash
  python3 scripts/import_kaggle_csv.py Amazon-Products.csv --per-category 50 --to-sqlite
  ```
- **Server-Side Pagination & SQLite Indexes:** `GET /api/products?page=1&limit=24&category=Smartphones` is indexed on `category`, `price`, and `brand`.
