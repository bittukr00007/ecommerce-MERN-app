# ShopMERN — Full-Stack E-Commerce App

A complete **MERN Stack E-Commerce Application** with JWT authentication, product catalog, shopping cart, order management, and admin product management.

## 🚀 Tech Stack

- **Frontend:** React.js (Vite), React Router, Tailwind CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT (JSON Web Tokens)
- **Password Security:** bcryptjs

## ✨ Features

### 👤 User Features

- User registration and login with hashed passwords
- JWT-based authentication
- Role-based access control (Customer / Admin)
- Browse and search products
- Filter products by category
- Product pagination
- View individual product details
- Add products to cart
- Update cart quantities and remove items
- Server-side cart linked to the logged-in user
- Cart persistence across sessions and devices
- Checkout and place orders
- Stock validation during checkout
- Automatic inventory updates after order placement
- View personal order history

### 🛠️ Admin Features

- Protected admin-only routes
- Add new products
- Edit existing products
- Delete products
- Manage product name, price, category, stock, description, and image URL
- View all customer orders
- Update order status

### ⚙️ Backend Features

- RESTful API architecture
- MongoDB database integration using Mongoose
- Authentication and authorization middleware
- Server-side cart management
- Stock validation and inventory management
- Order creation and management

## 📁 Project Structure

```text
ecommerce-app/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── middleware/
│   │   └── auth.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   │
│   ├── seed.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   │
│   │   ├── components/
│   │   │   ├── AdminRoute.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── PrivateRoute.jsx
│   │   │   └── ProductCard.jsx
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AdminOrders.jsx
│   │   │   ├── AdminProducts.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Orders.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   └── Register.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── postcss.config.js
│
└── README.md
```

## 💻 Installation and Setup

### 1. Clone the Repository

```bash
git clone <your-github-repository-url>
cd ecommerce-app
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

Start the backend server:

```bash
npm run dev
```

**Backend URL:** `http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

**Frontend URL:** `http://localhost:5173`

The frontend uses Vite to proxy `/api` requests to the backend server.

## 🔐 Admin Account Setup

To access admin features:

1. Register a normal account through the application.
2. Open **MongoDB Compass**.
3. Connect to your MongoDB database.
4. Open the `users` collection.
5. Find your registered user.
6. Change the `role` field from `"customer"` to `"admin"`.
7. Log in again to access admin features.

## 📡 API Endpoints

### Authentication APIs

**Base URL:** `/api/auth`

| Method | Route | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Create account |
| `POST` | `/api/auth/login` | Public | Login and get JWT |
| `GET` | `/api/auth/profile` | User | Get logged-in user profile |

### Product APIs

**Base URL:** `/api/products`

| Method | Route | Auth | Description |
|---|---|---|---|
| `GET` | `/api/products` | Public | List, search, filter and paginate products |
| `GET` | `/api/products/:id` | Public | Get single product |
| `POST` | `/api/products` | Admin | Create product |
| `PUT` | `/api/products/:id` | Admin | Update product |
| `DELETE` | `/api/products/:id` | Admin | Delete product |

**Product Search Example:**

```text
GET /api/products?keyword=shoes&category=footwear&page=1&limit=12
```

**Supported Query Parameters:**

- `keyword` — Search products by keyword
- `category` — Filter products by category
- `page` — Select page number
- `limit` — Number of products per page

### Cart APIs

**Base URL:** `/api/cart`

| Method | Route | Auth | Description |
|---|---|---|---|
| `GET` | `/api/cart` | User | Get current user's cart |
| `POST` | `/api/cart` | User | Add item to cart |
| `PUT` | `/api/cart/:productId` | User | Update item quantity |
| `DELETE` | `/api/cart/:productId` | User | Remove item from cart |

**Example Request Body — Add to Cart:**

```json
{
  "productId": "PRODUCT_ID",
  "quantity": 1
}
```

### Order APIs

**Base URL:** `/api/orders`

| Method | Route | Auth | Description |
|---|---|---|---|
| `POST` | `/api/orders` | User | Place order from cart |
| `GET` | `/api/orders/my` | User | List personal orders |
| `GET` | `/api/orders/:id` | User/Admin | Get single order |
| `GET` | `/api/orders` | Admin | List all orders |
| `PUT` | `/api/orders/:id/status` | Admin | Update order status |

**Example Request Body — Place Order:**

```json
{
  "shippingAddress": "Your shipping address"
}
```

**Example Request Body — Update Order Status:**

```json
{
  "status": "shipped"
}
```

## 🔒 Security

- Passwords are hashed using `bcryptjs`.
- JWT tokens are used for authentication.
- Protected routes require a valid JWT token.
- Admin routes require admin authorization.
- Sensitive credentials are stored in environment variables.
- The `.env` file should never be committed to GitHub.

## 🔮 Future Enhancements

- Email OTP verification during registration
- Forgot password and password reset using email OTP
- Payment gateway integration using Razorpay or Stripe
- Product image uploads using Cloudinary and Multer
- Automated backend testing using Jest and Supertest
- Frontend testing using React Testing Library
- Deployment to a cloud hosting platform

## 💳 Payment Integration

Payment gateway integration is not included yet. The application currently focuses on the core e-commerce workflow, including authentication, product management, cart operations, and order management.

## 👨‍💻 Author

**Developed as a MERN Stack Full-Stack E-Commerce Project.**