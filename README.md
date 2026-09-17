# ShopMERN — Full-Stack E-Commerce App

A complete MERN stack e-commerce application with JWT authentication,
product catalog, cart, and order management.

## Stack
- **Frontend:** React (Vite), React Router, Tailwind CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT (JSON Web Tokens), bcrypt password hashing

## Features
- User registration/login with hashed passwords and JWT auth
- Role-based access (customer / admin) via middleware
- Product listing with search (MongoDB text index), category filter, and pagination
- Server-side cart tied to the logged-in user (persists across sessions/devices)
- Checkout flow that validates stock, creates an order, and decrements inventory
- Order history per user
- Admin-only routes for creating/editing/deleting products and viewing all orders

## Project Structure
```
ecommerce-app/
├── backend/
│   ├── config/db.js
│   ├── models/        (User, Product, Order)
│   ├── middleware/auth.js
│   ├── routes/         (auth, products, cart, orders)
│   └── server.js
└── frontend/
    └── src/
        ├── api/axios.js
        ├── context/     (AuthContext, CartContext)
        ├── components/  (Navbar, ProductCard, PrivateRoute)
        └── pages/       (Home, ProductDetail, Cart, Checkout, Orders, Login, Register)
```

## Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
# edit .env: set MONGO_URI (local Mongo or MongoDB Atlas) and JWT_SECRET
npm run dev
```
Server runs on `http://localhost:5000`.

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs on `http://localhost:5173` and proxies `/api` calls to the backend.

### 3. Create an admin user (optional)
Register normally via the app, then manually update that user's `role` field
to `"admin"` in MongoDB (e.g. via MongoDB Compass or the mongo shell) to
unlock the admin-only product/order routes.

## API Endpoints

| Method | Route                    | Auth       | Description                      |
|--------|---------------------------|------------|-----------------------------------|
| POST   | /api/auth/register        | Public     | Create account                   |
| POST   | /api/auth/login           | Public     | Log in, get JWT                  |
| GET    | /api/auth/profile         | User       | Get logged-in user                |
| GET    | /api/products              | Public     | List/search/filter products       |
| GET    | /api/products/:id         | Public     | Get single product                |
| POST   | /api/products              | Admin      | Create product                    |
| PUT    | /api/products/:id         | Admin      | Update product                    |
| DELETE | /api/products/:id         | Admin      | Delete product                    |
| GET    | /api/cart                  | User       | Get current user's cart           |
| POST   | /api/cart                  | User       | Add item to cart                  |
| PUT    | /api/cart/:productId       | User       | Update item quantity              |
| DELETE | /api/cart/:productId       | User       | Remove item from cart             |
| POST   | /api/orders                | User       | Place order from cart             |
| GET    | /api/orders/my             | User       | List own orders                   |
| GET    | /api/orders/:id            | User/Admin | Get single order                  |
| GET    | /api/orders                 | Admin      | List all orders                   |
| PUT    | /api/orders/:id/status     | Admin      | Update order status               |

## Notes / Next Steps
- Add product seed data (a `seed.js` script with `mongoose` inserts) to populate
  the catalog for testing.
- Payment integration (Stripe/Razorpay) is not included — `paymentStatus` on
  Order is a placeholder for that.
- Add image upload (e.g. Cloudinary/Multer) instead of relying on `imageUrl` strings.
- Add automated tests (Jest + Supertest for backend, React Testing Library for frontend).
