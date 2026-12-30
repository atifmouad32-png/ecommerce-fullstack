# E-commerce Full Stack — Mouad Atif

A complete online store built from scratch: product catalogue, cart, demo
authentication, checkout and product administration.

## Tech stack

| Part | Technologies |
|---|---|
| Frontend | React 18, Redux Toolkit, Redux Thunk (`createAsyncThunk`), React Router |
| Backend | Node.js, Express, JWT, bcryptjs |
| Database | MongoDB (via Mongoose) — **with automatic JSON fallback** (see below) |
| Prices | Moroccan dirhams (MAD); the shop UI is in French |

## Features

- **Catalogue**: product list, search, filter by category, sort by price or rating.
- **Product detail**: description, price, stock, rating, add to cart.
- **Cart (Redux)**: quantities, removal, totals, persisted in `localStorage`.
- **Demo authentication**: JWT login, `client` / `admin` roles. Passwords are
  never stored in plain text (hashed with bcrypt at startup).
- **Checkout**: name / address / phone form, cash-on-delivery, server-side
  stock check and total calculation, stock decrement, order confirmation.
- **My orders**: order history for the logged-in customer.
- **Admin**: full product CRUD (routes protected by JWT + admin role) and
  view of all orders.

## Database — MongoDB or demo mode

**The app works even without MongoDB.** At startup, the backend tries to
connect to `MONGODB_URI`:

- If MongoDB is reachable → products and orders are stored in MongoDB (the
  12 demo products are inserted if the collection is empty).
- Otherwise (no `MONGODB_URI`, or MongoDB unreachable) → the backend switches
  to **demo mode** and stores data in `backend/data/db.json` (a local JSON
  file, recreated with the demo products). The active mode is printed at
  startup and shown on `GET /api/health`.

### MongoDB setup

1. Install MongoDB Community and start it (`mongod`, or the MongoDB Server
   Windows service).
2. In `backend/`, copy `.env.example` to `.env` and set:
   `MONGODB_URI=mongodb://localhost:27017/ecommerce`

## Requirements

- Node.js 18+ and npm
- (Optional) A local or remote MongoDB — otherwise demo mode starts
  automatically.

## How to run

### 1. Backend (port 5000)

```bash
cd backend
cp .env.example .env   # optional: adjust JWT_SECRET, MONGODB_URI, demo passwords
npm install
npm start              # or: npm run dev (auto-restart)
```

Check: `http://localhost:5000/api/health` →
`{"status":"ok","mode":"json"|"mongo", ...}`

### 2. Frontend (port 5173)

```bash
cd frontend
npm install
npm run dev            # development
# or: npm run build && npm run preview   # production build
```

Open `http://localhost:5173`.

The Vite proxy forwards `/api` to the backend (`http://localhost:5000`) in
development. In production, set `VITE_API_URL=http://localhost:5000/api` in
`frontend/.env`.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Client | `demo@boutique.ma` | `demo1234` |
| Admin | `admin@boutique.ma` | `admin1234` |

These are **demo-only** accounts: they only exist in memory, their passwords
are hashed with bcrypt at startup and can be changed via `DEMO_PASSWORD` /
`ADMIN_PASSWORD` in `backend/.env`. No real payment is processed
(cash-on-delivery is simulated).

## Demo data

12 products in French (electronics, fashion, home, beauty, sport), prices in
MAD, Unsplash images: headphones, smartwatch, sneakers, backpack, espresso
machine, LED lamp, argan cream, oud perfume, yoga mat, insulated bottle,
mechanical keyboard, denim jacket.

To reset the demo-mode data: `cd backend && npm run seed` (deletes
`data/db.json`).

## Project structure

```
ecommerce-fullstack/
├── backend/
│   ├── server.js                 # Express entry point, auth routes
│   ├── src/
│   │   ├── store.js              # Data layer: MongoDB or JSON file (same API)
│   │   ├── auth.js               # JWT + bcrypt, demo accounts
│   │   ├── seedProducts.js       # 12 demo products
│   │   ├── seed.js               # Demo data reset
│   │   └── routes/
│   │       ├── products.js       # Product CRUD (admin-protected)
│   │       └── orders.js         # Order creation and listing
│   └── data/db.json              # Demo-mode data (created at runtime)
└── frontend/
    └── src/
        ├── app/store.js          # Redux store
        ├── api/client.js         # API calls + MAD formatting
        ├── features/             # Redux slices: products, cart, auth, orders
        ├── components/           # Header, ProductCard
        └── pages/                # Home, Product, Cart, Checkout, Login, Orders, Admin
```

## API (summary)

| Method | Route | Access |
|---|---|---|
| GET | `/api/health` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/products?search=&category=&sort=` | Public |
| GET | `/api/products/:id` | Public |
| POST / PUT / DELETE | `/api/products…` | Admin (JWT) |
| POST | `/api/orders` | Logged in |
| GET | `/api/orders` | Logged in (admin: all) |

## Known limitations

- Demo-only authentication: no sign-up, no real user management in the
  database.
- No real payment: checkout simulates cash on delivery.
- In JSON demo mode, data is not shared between multiple server instances.

## Author

**Mouad Atif** — Full Stack Development student at OFPPT CFAIJ, Fès, Morocco.

- GitHub: https://github.com/atifmouad32-png
- LinkedIn: https://www.linkedin.com/in/mouad-atif-759387439/
