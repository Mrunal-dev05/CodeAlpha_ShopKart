# ShopKart — Full-Stack E-Commerce Store

A responsive e-commerce demo built for **CodeAlpha Full Stack Development Internship — Task 1**. It includes a product catalogue, product details, cart, user registration/login, and order processing.

## Features

- Curated product catalogue plus an expanded catalogue imported from DummyJSON and cached in persistent storage.
- Product search, category/brand filters, price and rating filters, and sorting.
- Product detail modals with variants, specifications, delivery pincode check, and customer reviews.
- Shopping cart, wishlist, Save for Later, coupon codes, and price breakdown.
- Server-side account registration and login. Passwords are hashed with bcrypt before storage.
- Signed seven-day JWT sessions.
- Server-side order creation, coupon calculation, order history, and cancellation.
- Private Vercel Blob storage for persistent catalogue, account, cart, review, and order records.
- Responsive layout for desktop and mobile.

## Tech stack

- **Frontend:** HTML5, CSS3, Tailwind CSS, Vanilla JavaScript, Lucide Icons.
- **Backend:** Vercel Serverless Functions (Node.js).
- **Authentication:** bcryptjs + JSON Web Tokens.
- **Persistent storage:** Private Vercel Blob store (JSON documents).
- **Deployment:** Vercel, connected to this GitHub repository.

## Live demo

- **Website:** https://codealphashopkart.vercel.app
- **GitHub:** https://github.com/Mrunal-dev05/CodeAlpha_ShopKart

## Demo account

- **Email:** `demo@shopkart.in`
- **Password:** `CodeAlpha@123`

New visitors can also create their own account.

## Run locally

1. Install Node.js 22 or later.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a private Vercel Blob store and copy its read-write token into `.env.local`. Set a separate random JWT secret for local development.

   ```bash
   cp .env.example .env.local
   ```

4. Start the Vercel development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vercel CLI.

## API routes

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Storage and catalogue health check |
| GET | `/api/products` | Read the product catalogue |
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Sign in and receive a JWT |
| GET / PUT | `/api/account/data` | Read or update a signed-in user's cart and wishlist |
| GET | `/api/orders` | Read the signed-in user's orders |
| POST | `/api/orders` | Validate cart items and create an order |
| PATCH | `/api/orders/:id/cancel` | Cancel an eligible order |
| GET / POST | `/api/products/:id/reviews` | Read or add product reviews |

## Data and payment notes

The private Blob store persists product catalogue data, password-hashed user records, carts, wishlists, reviews, and orders between Vercel function invocations. The browser only receives a signed session token; it never receives the Blob storage credential.

Checkout is a **demo order flow**. Payment methods are selectable for demonstration, but no real payment is collected or processed. Do not use this project to accept real payments or production customer data without adding a payment provider, a transactional database, stricter operational controls, and a privacy policy.

## Deployment

The repository is connected to Vercel. Pushes to the `main` branch trigger deployments. The Vercel project uses the `public` directory for static assets and `api/` for serverless functions. The project requires the private Blob store's `BLOB_READ_WRITE_TOKEN` environment variable.
