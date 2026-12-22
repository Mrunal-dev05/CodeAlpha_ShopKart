# ShopKart

**ShopKart** is a full-stack e-commerce web application built to demonstrate the core workflows of an online shopping platform. It brings together product discovery, customer accounts, cart management, checkout, and order history in a responsive interface.

**Live application:** https://codealphashopkart.vercel.app  
**Source code:** https://github.com/Mrunal-dev05/CodeAlpha_ShopKart

## Project Overview

ShopKart is designed around the end-to-end shopping journey: customers can browse a multi-category catalogue, search and filter products, manage a wishlist and shopping cart, create an account, and place demo orders with a structured delivery address.

The catalogue is designed to support **5,000+ product listings**, spanning consumer electronics, computing, fashion, home and kitchen, beauty, gaming, sports, books, and other retail categories. The expanded catalogue includes generated demonstration listings alongside the curated products already included in the project. Product listings are illustrative and do not represent verified retailer inventory.

## Key Features

### Product Discovery
- Multi-category catalogue with 5,000+ generated and curated demonstration listings.
- Product search across product names, brands, categories, and descriptions.
- Category filtering, price and rating filters, and sorting options.
- Product detail views with descriptions, specifications, variants, ratings, and reviews.
- Product availability and stock information for demonstration purposes.

### Shopping Experience
- Add to cart, update quantities, and remove items.
- Wishlist and Save for Later functionality.
- Coupon application and order price breakdown.
- Checkout form with recipient details, mobile number, street address, locality, landmark, city, state, and PIN code.
- Saved delivery address and order history for signed-in customers.

### Accounts and Orders
- Customer registration and sign-in through server-side API routes.
- Password hashing with bcrypt.
- Signed JWT-based sessions.
- Server-side cart and account data handling.
- Order creation, order history, and eligible order cancellation.
- Product review retrieval and submission.

### Responsive Interface
- Responsive layouts for desktop and mobile screens.
- Product-focused browsing and shopping workflows.
- Clear cart, checkout, and order status interactions.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, Tailwind CSS, Vanilla JavaScript |
| Icons | Lucide |
| Backend | Node.js, Vercel Serverless Functions |
| API | REST-style HTTP endpoints |
| Authentication | bcryptjs, JSON Web Tokens (JWT) |
| Persistent storage | Private Vercel Blob storage |
| Hosting and deployment | Vercel |
| Version control | Git, GitHub |

## Architecture

ShopKart uses a static frontend served from the `public/` directory and serverless API handlers in `api/`. Shared backend logic is maintained in `lib/shopkart-api.js`.

The frontend communicates with the backend through HTTP API endpoints. Authentication and order operations are handled server-side. Persistent application records are stored in a private Vercel Blob store; storage credentials remain in server-side environment variables and are not exposed to the browser.

```text
ShopKart
├── api/                 # Serverless API route handlers
├── database/            # Catalogue and initial review data
├── lib/                 # Shared API, authentication and data logic
├── public/              # Frontend application and static assets
├── package.json         # Dependencies and scripts
└── vercel.json          # Vercel deployment configuration
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Application, storage, and catalogue health check |
| GET | `/api/products` | Retrieve, search, filter, sort, and paginate products |
| POST | `/api/auth/register` | Register a customer account |
| POST | `/api/auth/login` | Authenticate a customer |
| GET / PUT | `/api/account/data` | Retrieve or update customer account data |
| GET | `/api/orders` | Retrieve the signed-in customer's orders |
| POST | `/api/orders` | Validate cart and delivery details and create a demo order |
| PATCH | `/api/orders/:id/cancel` | Cancel an eligible order |
| GET / POST | `/api/products/:id/reviews` | Retrieve or submit product reviews |

## Run Locally

### Prerequisites
- Node.js 22 or later
- npm
- Vercel CLI
- A Vercel Blob store for persistent application data

### Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/Mrunal-dev05/CodeAlpha_ShopKart.git
   cd CodeAlpha_ShopKart
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your local environment file:

   ```bash
   cp .env.example .env.local
   ```

4. Configure the required server-side environment variables in `.env.local`:

   | Variable | Purpose |
   |---|---|
   | `BLOB_READ_WRITE_TOKEN` | Private Vercel Blob read/write access |
   | `JWT_SECRET` | Secret used to sign and verify authentication tokens; use a random value of at least 32 characters |

   Never commit real credentials or environment files to GitHub.

5. Start the local development server:

   ```bash
   npm run dev
   ```

6. Open the local URL provided by the Vercel CLI.

## Deployment

The GitHub repository is connected to Vercel. Commits pushed to the `main` branch trigger a deployment.

Live deployment: https://codealphashopkart.vercel.app

Configure `BLOB_READ_WRITE_TOKEN` and `JWT_SECRET` in the Vercel project's Environment Variables for the environments where the application will run.

## Important Project Scope

ShopKart currently demonstrates an e-commerce workflow; it is **not a live payment-enabled retail platform**.

- Checkout creates a demo order. No real payment is authorised, collected, or processed.
- Catalogue listings, prices, ratings, stock levels, and seller names are demonstration data and are not verified live inventory.
- The current persistence layer uses JSON records in Vercel Blob. It is appropriate for demonstrating application workflows, but it does not provide relational database transactions or the concurrency guarantees expected of a production commerce system.
- Before handling real customers or payments, the project needs a transactional database, payment gateway integration, production-grade operational monitoring, and appropriate privacy and security controls.

## Future Improvements

- Migrate account, catalogue, and order data to managed PostgreSQL with transactional checkout.
- Integrate a payment provider and verified order-payment reconciliation.
- Add automated end-to-end tests for registration, sign-in, cart, checkout, and order management.
- Introduce inventory reservation, idempotent order creation, and operational monitoring.
- Connect verified product feeds and product imagery.

## Author

**Mrunal Pimpale**  
Computer Engineering Student | Aspiring Software Developer

GitHub: https://github.com/Mrunal-dev05
