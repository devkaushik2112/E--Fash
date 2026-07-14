<div align="center">

# E-Fash

### A Modern Fashion E-Commerce Platform

*Full-stack MERN application inspired by Myntra — built for a premium shopping experience*

---

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=flat-square&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite)

</div>

---

## Screenshots

> Add screenshots to a `/screenshots` folder and uncomment the lines below.

<!-- 
| Home Page | Product Listing | Product Detail |
|:---------:|:---------------:|:--------------:|
| ![Home](screenshots/home.png) | ![Products](screenshots/products.png) | ![Detail](screenshots/product-detail.png) |

| Cart | Wishlist | Checkout |
|:----:|:--------:|:--------:|
| ![Cart](screenshots/cart.png) | ![Wishlist](screenshots/wishlist.png) | ![Checkout](screenshots/checkout.png) |

| Admin Dashboard | Order Management |
|:---------------:|:----------------:|
| ![Admin](screenshots/admin-dashboard.png) | ![Orders](screenshots/orders.png) |
-->

---

## Features

### Customer

| Feature | Description |
|---------|-------------|
| **Authentication** | JWT-based signup, login, and persistent sessions |
| **Home Page** | Hero banner, category grid, featured & trending products |
| **Product Listing** | Filters by category, price range, search with pagination |
| **Product Detail** | Image gallery, size & color selector, reviews & ratings |
| **Shopping Cart** | Add, update quantity, remove items — synced to MongoDB |
| **Wishlist** | Toggle products, persisted per user |
| **Checkout** | Shipping address form, payment method selection |
| **Order History** | View all past orders with status tracking |
| **User Profile** | Update name, email, phone, and password |
| **Multilingual** | English, Hindi, and Japanese |
| **Light / Dark Theme** | System-aware theme with manual toggle |
| **Toasts & Animations** | Framer Motion transitions + react-toastify notifications |

### Admin

| Feature | Description |
|---------|-------------|
| **Dashboard** | Revenue, orders, products, and customer statistics |
| **Product Management** | Create, update, delete products with image URLs |
| **Inventory Control** | Update stock, toggle featured/trending/active status |
| **Order Management** | View and update order status |

---

## Tech Stack

### Frontend

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 19 | UI library |
| TypeScript | 6 | Static typing |
| Vite | 8 | Build tool & dev server |
| Tailwind CSS | 3 | Utility-first styling |
| Redux Toolkit | 2 | Global state management |
| React Router | 7 | Client-side routing |
| Framer Motion | 12 | Animations & transitions |
| Axios | 1 | HTTP client |
| React Hook Form | 7 | Form management |
| React Toastify | 11 | Toast notifications |
| i18next | 26 | Internationalisation |

### Backend

| Technology | Version | Purpose |
|-----------|---------|---------|
| Node.js | LTS | Runtime |
| Express | 4 | REST API framework |
| MongoDB | 8 | Database |
| Mongoose | 8 | ODM |
| JSON Web Token | 9 | Authentication |
| bcryptjs | 2 | Password hashing |
| dotenv | 16 | Environment variables |

### Testing

| Technology | Purpose |
|-----------|---------|
| Jest | Test runner |
| Supertest | HTTP integration tests |
| MongoDB Memory Server | In-memory DB for isolated tests |

---

## Project Structure

```
E--Fash/
├── frontend/                   # React + TypeScript client
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── Navbar.tsx
│   │   │   ├── ProductCard.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── LanguageSelector.tsx
│   │   ├── pages/              # Route-level page components
│   │   │   ├── Home.tsx
│   │   │   ├── Products.tsx
│   │   │   ├── ProductDetail.tsx
│   │   │   ├── Cart.tsx
│   │   │   ├── Wishlist.tsx
│   │   │   ├── Checkout.tsx
│   │   │   ├── Orders.tsx
│   │   │   ├── Profile.tsx
│   │   │   ├── AdminDashboard.tsx
│   │   │   └── AdminProducts.tsx
│   │   ├── store/              # Redux Toolkit slices
│   │   │   └── slices/
│   │   │       ├── authSlice.ts
│   │   │       ├── productSlice.ts
│   │   │       ├── cartSlice.ts
│   │   │       ├── wishlistSlice.ts
│   │   │       └── checkoutSlice.ts
│   │   ├── types/              # TypeScript interfaces
│   │   ├── contexts/           # ThemeContext
│   │   ├── hooks/              # useAppDispatch, useAppSelector
│   │   └── i18n/               # Locale JSON (en, hi, ja)
│   ├── package.json
│   └── vite.config.ts
│
├── backend/                    # Express REST API
│   ├── controllers/            # Route handler logic
│   ├── models/                 # Mongoose schemas
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/                 # Express routers
│   ├── middleware/             # auth.js (JWT protect + admin)
│   ├── tests/                  # Jest + Supertest test suites
│   ├── seed.js                 # Database seeder (60-80 products)
│   ├── server.js
│   ├── app.js
│   ├── .env.example
│   └── package.json
│
└── .gitignore
```

---

## Getting Started

### Prerequisites

- **Node.js** v18 or higher — [Download](https://nodejs.org)
- **MongoDB** — choose one:
  - [MongoDB Atlas](https://www.mongodb.com/atlas) (cloud, free tier — recommended)
  - [MongoDB Community Edition](https://www.mongodb.com/try/download/community) (local install)
- **npm** v9 or higher (included with Node.js)

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/e-fash.git
cd e-fash
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create the environment file:

```bash
cp .env.example .env
```

Open `.env` and fill in your values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/efash
JWT_SECRET=your_super_secret_key_minimum_32_chars
JWT_EXPIRES_IN=30d
```

> **MongoDB Atlas quick setup:**
> 1. Create a free account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
> 2. Create a free shared cluster
> 3. Under **Database Access** — create a user with *Read and Write* permissions
> 4. Under **Network Access** — add your IP address (or `0.0.0.0/0` for development)
> 5. Click **Connect** > **Drivers**, copy the connection string, replace `<password>`

---

### 3. Seed the Database

```bash
npm run seed
```

This inserts 60–80 realistic fashion products and a default admin account.

---

### 4. Start the Backend

```bash
# Development (hot reload)
npm run dev

# Production
npm start
```

API available at **http://localhost:5000**

---

### 5. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

App available at **http://localhost:5173**

---

### 6. Default Admin Credentials

```
Email:    admin@efash.com
Password: admin123
```

Navigate to `/admin/dashboard` after logging in.

---

## API Reference

Base URL: `http://localhost:5000/api`

### Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| POST | `/auth/signup` | — | Register new user |
| POST | `/auth/login` | — | Login, returns JWT |
| GET | `/auth/me` | JWT | Get current user |

### Products

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| GET | `/products` | — | List products (`?category`, `?search`, `?minPrice`, `?maxPrice`, `?page`, `?limit`) |
| GET | `/products/:id` | — | Get single product |
| POST | `/products` | Admin | Create product |
| PUT | `/products/:id` | Admin | Update product |
| DELETE | `/products/:id` | Admin | Delete product |
| POST | `/products/:id/reviews` | JWT | Add review |

### Cart

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| GET | `/cart` | JWT | Get cart |
| POST | `/cart` | JWT | Add item (`productId`, `size`, `color`) |
| PUT | `/cart/:itemId` | JWT | Update quantity |
| DELETE | `/cart/:itemId` | JWT | Remove item |
| DELETE | `/cart` | JWT | Clear cart |

### Wishlist

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| GET | `/wishlist` | JWT | Get wishlist |
| POST | `/wishlist` | JWT | Add product (`productId`) |
| DELETE | `/wishlist/:productId` | JWT | Remove product |
| DELETE | `/wishlist` | JWT | Clear wishlist |

### Orders

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| POST | `/orders` | JWT | Create order |
| GET | `/orders` | JWT | Get user orders |
| GET | `/orders/:id` | JWT | Get order by ID |
| PUT | `/orders/:id` | Admin | Update order status |

### User

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| GET | `/user/profile` | JWT | Get profile |
| PUT | `/user/profile` | JWT | Update profile |
| PUT | `/user/password` | JWT | Change password |
| PUT | `/user/language` | JWT | Update language preference |

### Admin

| Method | Endpoint | Auth | Description |
|--------|----------|:----:|-------------|
| GET | `/admin/dashboard` | Admin | Statistics |
| POST | `/admin/products` | Admin | Create product |
| PUT | `/admin/products/:id` | Admin | Update product |
| DELETE | `/admin/products/:id` | Admin | Delete product |
| PATCH | `/admin/products/:id/stock` | Admin | Update stock |
| PATCH | `/admin/products/:id/featured` | Admin | Toggle featured |
| PATCH | `/admin/products/:id/trending` | Admin | Toggle trending |
| PATCH | `/admin/products/:id/status` | Admin | Toggle active/inactive |

---

## Running Tests

```bash
cd backend

# Run all tests
npm test

# Watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

Coverage target: **90%** across statements, branches, functions, and lines.

Test suites:

| File | Coverage |
|------|----------|
| `auth.test.js` | Signup, login, token validation, duplicate prevention |
| `product.test.js` | CRUD, filters, pagination, authorization |
| `cart.test.js` | Add, update quantity, remove, clear |
| `wishlist.test.js` | Add, remove, duplicate prevention |
| `order.test.js` | Create, stock deduction, status updates |
| `user.test.js` | Profile update, password change, language preference |
| `admin.test.js` | Dashboard stats, role authorization |
| `health.test.js` | API health check endpoint |

---

## Internationalisation

Language can be switched from the Navbar. Preference is saved per user in MongoDB and restored on next login.

| Language | Code |
|----------|------|
| English | `en` |
| Hindi | `hi` |
| Japanese | `ja` |

---

## Theming

Light and Dark modes are supported via CSS custom properties managed by `ThemeContext`. The selected theme persists in `localStorage`.

---

## Future Improvements

- [ ] Payment gateway integration (Razorpay / Stripe)
- [ ] Order confirmation emails via Nodemailer
- [ ] Product image upload via Cloudinary or AWS S3
- [ ] Advanced search with MongoDB Atlas Search
- [ ] Coupon and promo code system at checkout
- [ ] Interactive size guide modal
- [ ] Side-by-side product comparison
- [ ] Social login via Google / GitHub OAuth
- [ ] Order status push notifications
- [ ] PWA support with offline capability
- [ ] Redis caching for product listings and sessions
- [ ] API rate limiting with express-rate-limit
- [ ] CI/CD pipeline with GitHub Actions
- [ ] Docker Compose for one-command startup
- [ ] Sales analytics with charts on the admin dashboard

---

## License

This project is licensed under the **MIT License**.

---

<div align="center">

Made with love by **DevKaushik**

</div>