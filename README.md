# Shopping Cart App

A simple e-commerce app where you can browse products and add them to your cart. Built with React and Node.js.

## What's inside

The backend handles the API stuff - it has some hardcoded products and processes orders. The frontend is a React app that shows the products and manages your shopping cart.

## Getting started

First, install everything:

```bash
cd backend
npm install
```

```bash
cd frontend  
npm install
```

Then start the backend:
```bash
cd backend
npm start
```

And in another terminal, start the frontend:
```bash
cd frontend
npm start
```

Open your browser and go to `http://localhost:3000`

## What you can do

- Browse 8 different products
- Add items to your cart
- Change quantities in the cart
- Checkout (it just logs the order for now)
- Your cart stays even if you refresh the page

## For developers

Run the backend in dev mode:
```bash
cd backend && npm run dev
```

Run tests:
```bash
cd backend && npm test
```

Build the frontend:
```bash
cd frontend && npm run build
```

The API has two endpoints:
- `GET /api/products` - gets all products
- `POST /api/checkout` - processes your order