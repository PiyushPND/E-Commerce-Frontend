# ShopSmart

A responsive e-commerce storefront built with React and the Context API as a Bleep Web Development Minor Project. Browse a product catalogue, manage a persistent cart and wishlist, and ask the Gemini-powered shopping assistant for recommendations.

## Features

- **Home** — A landing page with featured products and navigation to the shop.
- **Product catalogue** — Responsive cards with images, names, categories, ratings and prices in INR.
- **Search and filters** — Search by product name or category and filter by category on the Shop page.
- **Product details** — View a product image, description, rating and price, then add it to the cart or wishlist.
- **Shopping cart** — Add items, change quantities, remove items and view the item count, subtotal, delivery and total.
- **Wishlist** — Save and remove products using animated heart buttons.
- **Theme switcher** — Toggle between light and dark themes.
- **Shopping assistant** — Ask questions about the catalogue through Gemini. Assistant replies support Markdown.
- **Local persistence** — Cart, wishlist and theme preferences are stored in the browser's local storage.

## Tech stack

| Area | Technology |
| --- | --- |
| UI | React, JSX, CSS, Lucide React |
| State | React Context API, `useState`, `useEffect`, `useMemo` |
| Routing | React Router |
| Development and build | Vite |
| Assistant backend | Node.js, Express, Google Gemini API |
| Markdown | React Markdown, remark-gfm |

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+ within the versions supported by Vite 8
- npm
- A Gemini API key if you want to use the shopping assistant

### Install

Clone the repository, open its root directory in a terminal and run

```bash
npm ci
```

### Configure the assistant

Create a `.env` file in the project root. Add a key from [Google AI Studio](https://aistudio.google.com/apikey).

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

`GEMINI_MODEL` is optional and defaults to `gemini-3.5-flash-lite`. The backend also accepts an optional `PORT` variable and defaults to 8787. If you change the port, update the proxy target in `vite.config.js` to match. Keep the key in the backend environment and do not commit `.env`.

The storefront works without a Gemini key. Chat requests require a configured key and available Gemini quota.

### Run locally

Start the backend in one terminal

```bash
npm run server
```

Start the frontend in another terminal

```bash
npm run dev
```

Open the URL printed by Vite, normally [http://localhost:5173](http://localhost:5173). Vite forwards `/api` requests to the backend on port 8787. Restart the backend after changing `.env`.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run server` | Start the Express assistant backend |
| `npm run build` | Build the frontend into `dist/` |
| `npm run preview` | Preview the production frontend build locally |
| `npm run lint` | Run ESLint across the project |

## Project structure

```text
ShopSmart/
├── public/                    # Public assets
├── src/
│   ├── assets/                # Local image and SVG assets
│   ├── components/            # Navigation, cards, search, cart controls and chat
│   ├── context/               # Product, cart, wishlist and theme providers
│   ├── pages/                 # Home, products, product details and cart
│   ├── services/              # Product helpers and assistant requests
│   ├── products.js            # Static product catalogue
│   ├── App.jsx                # Routes and provider composition
│   └── main.jsx               # React entry point
├── index.html                 # HTML entry and application styles
├── server.js                  # Express API and Gemini integration
├── vite.config.js             # Vite configuration and API proxy
└── package.json               # Scripts and dependencies
```

## State management

React Context API shares catalogue, cart, wishlist and theme state across the storefront.

| Context | Responsibilities |
| --- | --- |
| `ProductContext` | Catalogue, search query, selected category and filtered products |
| `CartContext` | Cart items, quantities, item count and total |
| `WishlistContext` | Saved products and wishlist toggling |
| `ThemeContext` | Light and dark theme preference |

Providers wrap the application in `App.jsx`. Components access shared state through custom hooks such as `useCart` and `useProducts`.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home and featured products |
| `/products` | Searchable, filterable product listing |
| `/products/:id` | Product details |
| `/cart` | Cart and order summary |

## Assistant API

| Endpoint | Purpose |
| --- | --- |
| `GET /api/health` | Check that the backend is running |
| `POST /api/chat` | Send conversation messages and catalogue data to Gemini |

The frontend calls the backend through the Vite proxy during development. The backend supplies the catalogue to Gemini and returns the generated answer. Google API availability, pricing and quotas apply.

## Demo scope

The catalogue is static and lives in `src/products.js`. Product names, prices and ratings are illustrative. Product images are hosted externally, so displaying them requires an internet connection. Cart and wishlist data stay in the current browser.

Product details currently show one image per product. Checkout is a demonstration and does not process payments or place orders.

## Troubleshooting

- **Chat says the key is missing** — Check `GEMINI_API_KEY` in the root `.env` and restart the backend.
- **Chat requests fail** — Confirm the backend is running, the Vite proxy points to the right port, and the Gemini model and quota are available for your key.
- **Product images do not load** — Check your connection to the external image host.
