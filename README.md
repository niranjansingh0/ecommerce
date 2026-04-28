# MERN Market

Full-stack MERN e-commerce application with storefront, JWT auth, admin panel, order flow, Razorpay integration, Cloudinary upload endpoint, reviews, dark mode, and PWA-ready frontend.

## Stack

- `frontend`: React, Vite, Tailwind CSS, React Router, Axios, React Hot Toast
- `backend`: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, Razorpay, Nodemailer, Cloudinary

## Features

- Responsive home, catalog, product, cart, checkout, auth, and order-history pages
- Search, filtering, sorting, pagination, wishlist, and cart quantity management
- JWT authentication with admin/user role separation
- Product CRUD, order tracking, user listing, and inventory management for admins
- Razorpay and Cash on Delivery checkout modes
- Product ratings and reviews
- AI-style recommendation engine based on category, brand, tags, and price proximity
- PWA manifest support and dark mode

## Folder Structure

```text
backend/
  server.js
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
    utils/
frontend/
  src/
    components/
    context/
    hooks/
    pages/
    utils/
```

## Setup

1. Backend

```bash
cd backend
npm install
copy .env.example .env
npm run seed
npm run dev
```

2. Frontend

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

## Environment Notes

Backend `.env`

- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: JWT signing secret
- `CLIENT_URL`: frontend origin, usually `http://localhost:5173`
- `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`: required for online payment
- `CLOUDINARY_*`: required for admin image upload
- `SMTP_*`: required for real email delivery

Frontend `.env`

- `VITE_API_URL`: backend API base URL
- `VITE_RAZORPAY_KEY_ID`: Razorpay public key used by checkout

## Demo Credentials

- Admin: `admin@example.com` / `Admin@123`
- User: `demo@example.com` / `Demo@123`

## Important Notes

- COD orders are created immediately and trigger confirmation email on placement.
- Razorpay orders are created in pending state and confirmed after signature verification.
- If SMTP is not configured, order emails fall back to Nodemailer's JSON transport for local development.
