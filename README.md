# DJ Chemboi — Frontend (React + Tailwind + Framer Motion)

## Setup

```bash
npm install
cp .env.example .env     # defaults to http://127.0.0.1:8000/api — match your backend
npm run dev
```

Runs at http://localhost:5173. Make sure the Django backend (see `../backend`) is
running at the URL in `.env`, and that its `CORS_ALLOWED_ORIGINS` includes
`http://localhost:5173` (it does by default).

## How the API integration works

- `src/api/client.js` — fetch wrapper: attaches the JWT access token, auto-refreshes
  it on a 401, normalizes errors.
- `src/api/auth.js`, `catalog.js`, `cart.js`, `resources.js` — one function per
  backend endpoint (register, login, products, cart, orders, bookings, events, tracks).
- `src/context/AuthContext.jsx` — real JWT auth. Tokens live in `localStorage`;
  `/api/auth/me/` is called on load to restore the session.
- `src/context/CartContext.jsx` — **guests** get a `localStorage` cart so they can
  browse/add-to-cart without an account. The moment they log in or register, that
  guest cart is pushed to the backend cart and cleared locally — from then on the
  cart lives server-side.
- Product routes use the backend's `slug` (`/shop/:slug`), not a numeric id.
- `/checkout` and `/dashboard` are behind `RequireAuth` — placing an order and
  viewing order history both require a login, matching the backend's permissions.

## Running the full stack

```bash
# terminal 1
cd backend && source venv/bin/activate && python manage.py runserver

# terminal 2
cd dj-portfolio && npm run dev
```

Then visit http://localhost:5173 — Shop, Events, and Booking pull live data from
Django; Cart/Checkout/Dashboard require creating an account via `/register`.

## Payments & production notes

- Razorpay is wired as a placeholder: `Checkout.jsx` has a commented block showing
  where to open the Razorpay checkout modal once you add real keys on the backend.
- Digital mix downloads, gallery images, and track embeds are modeled on the backend
  but not yet surfaced as dedicated pages — the Home page's existing Mixes/Gallery
  sections still use their original static content pending that pass.
