# ☕ WakeUp Café — Web App
Live link - https://wakeupcafe-web.web.app/

A full-stack café ordering web app built with **Vue 3**, **Firebase**, and **jsPDF**. Customers can browse the menu, place orders, track delivery status, and download PDF receipts. Admins manage orders and promo codes from a dedicated dashboard with live analytics.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Vue 3 (Composition API) + Vite |
| Styling | Custom CSS + Tailwind utility classes |
| Database | Firebase Firestore |
| Auth | Firebase Authentication |
| Hosting | Firebase Hosting |
| PDF Generation | jsPDF (client-side, no backend) |
| PWA | vite-plugin-pwa + Workbox |

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.vue          # Top navigation with cart badge + dark mode
│   ├── Footer.vue          # Site footer
│   └── PWAPrompt.vue       # Install banner + offline indicator
├── composables/
│   └── useReceipt.js       # PDF receipt generator (jsPDF)
├── firebase/
│   └── config.js           # Firebase app initialization
├── router/
│   └── index.js            # Vue Router with auth guards
├── store/
│   └── cart.js             # Reactive cart store (localStorage)
├── views/
│   ├── Home.vue            # Landing page + today's specials
│   ├── Menu.vue            # Full menu with category filters
│   ├── Cart.vue            # Checkout with payment methods
│   ├── Profile.vue         # Order tracking + history
│   ├── AdminDashboard.vue  # Admin panel (orders, promos, analytics)
│   ├── Login.vue
│   └── Register.vue
├── main.css                # Global styles + CSS variables
└── main.js
```

---

## Features

### Customer
- **Menu** — Browse items by category, search, add to cart
- **Cart** — Adjust quantities, apply promo codes, choose payment method
- **Payment Methods** — Card, Mobile (Dialog/Mobitel/Hutch), Bank Transfer, Cash on Delivery
- **PDF Receipt** — Auto-generated and downloaded after every order
- **Order Tracking** — Real-time status steps (Pending → Confirmed → Preparing → Ready → Collected)
- **Order History** — Past orders with re-downloadable receipts
- **Dark Mode** — System-aware, toggle in navbar
- **PWA** — Installable on Android, iOS, and desktop. Menu and home page work offline

### Admin (`/admin`)
- **Orders Tab** — Live feed of all orders, update status with one click
- **Promo Codes Tab** — Create/deactivate percent or fixed-amount codes
- **Analytics Tab** — Revenue charts, best sellers, peak hours, order status breakdown (7 / 30 / 90 day ranges)

---

## Getting Started

### 1. Install dependencies

```bash
npm install
npm install jspdf vite-plugin-pwa --save-dev
```

### 2. Configure Firebase

Copy `src/firebase/config.js` and fill in your project credentials:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
}
```

### 3. Deploy Firestore security rules

```bash
firebase deploy --only firestore:rules
```

### 4. Generate PWA icons (run once)

```bash
npm install sharp
node generate-icons.js
# Then delete generate-icons.js
```

### 5. Run locally

```bash
npm run dev
```

### 6. Build and deploy

```bash
npm run build
firebase deploy
```

---

## Firestore Collections

| Collection | Purpose |
|---|---|
| `products` | Menu items (name, price, category, imageUrl, todaysSpecial) |
| `orders` | Customer orders with items, totals, status, payment info |
| `promoCodes` | Discount codes (code, type: percent/fixed, value, active) |
| `users` | User profile data (role: customer/admin) |

### Making a user Admin

In the Firebase Console, open **Firestore → users → {uid}** and set:
```
role: "admin"
```

---

## PDF Receipt

Receipts are generated entirely in the browser using **jsPDF** — no server call needed. The receipt includes:

- Order number, date/time, customer phone
- Itemized table with unit prices and line totals
- Subtotal, service fee, promo discount, grand total
- Payment method and status chip
- Order status badge
- Branded WakeUp Cafe header and footer

**Triggered from:**
- Success modal after placing an order (Cart page)
- Any order card in Profile → Active Orders or Order History

---

## PWA & Offline Support

| Page | Offline |
|---|---|
| Home | ✅ Cached |
| Menu | ✅ Cached (photos cached 7 days) |
| Cart | ✅ Cached (cannot submit without internet) |
| Profile / Admin | ❌ Requires Firestore connection |

Install prompt appears 3 seconds after first visit (once per 7 days).

---

## Environment Notes

- All card details entered on the Cart page are **for demo only** — wire up PayHere or Stripe for real card processing
- The service fee is hardcoded at **Rs. 50** in `Cart.vue` (`SERVICE_FEE = 50`)
- Admin route is protected by a Firestore role check — non-admin users are redirected

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build locally |
| `firebase deploy` | Deploy hosting + rules |
| `node generate-icons.js` | Generate PWA icons (run once) |
