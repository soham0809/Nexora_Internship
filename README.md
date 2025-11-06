# Vibe Commerce - Shopping Cart App

Simple full-stack e-commerce cart application.

## Tech Stack
- Frontend: React
- Backend: Node.js/Express
- Database: SQLite

## Setup

### Backend
```bash
cd backend
npm install
npm start
```
Server runs on port 5000.

### Frontend
```bash
cd frontend
npm start
```
App runs on port 3000.

## API Endpoints
- GET /api/products - Get all products
- POST /api/cart - Add item to cart
- DELETE /api/cart/:id - Remove item from cart
- GET /api/cart - Get cart with total
- POST /api/checkout - Process checkout

## Features
- Product grid with add to cart
- Cart view with items and total
- Remove/update cart items
- Checkout form with receipt modal
- SQLite database persistence
- Responsive design
