# 🥐 La Délice - Premium Artisanal Bakery Web Application

La Délice is a modern, responsive Single Page Application (SPA) designed for a premium bakery atelier. Built using **React**, **Redux Toolkit**, and **Vanilla CSS**, this project demonstrates high-quality state management, form validation, simulated asynchronous requests, and clean interface styling tailored for junior frontend developer job applications.

---

## 🌟 Key Features

* **🛒 Interactive Shopping Cart (Redux-powered):** Adding/removing items, updating quantities, and clearing the cart. Includes a promo code system where applying `BAKE10` calculates and applies a 10% discount on the subtotal.
* **🍰 Live Filterable Menu:** Instant filtering of bakery items by categories (Cakes, Pastries, Breads, Cookies), real-time search field, and sorting by price (Low to High / High to Low).
* **✉️ Contact & Catering Inquiry Panel:** Features a validation-secured form (checks name, valid email structure, and message text) with custom loading spinner states to simulate API latency.
* **📊 Admin Control Panel:**
  * **Real-time Analytics:** Tracks total revenue, order count, and items sold dynamically based on customer transactions.
  * **Inventory Management:** Toggle stock status for items; marking an item out of stock instantly disables the "Add to Cart" button and renders a "Sold Out" tag on the menu page.
  * **Live Orders Queue:** View details of incoming customer orders and mark pending orders as completed.
* **🎨 Premium Aesthetics & Theme Switch:** warm bakery-inspired palette (cream, chocolate, amber, gold) with a smooth manual Light/Dark theme toggle.

---

## 🛠️ Tech Stack & Libraries

* **Framework:** React 19 (Functional components, hooks)
* **Build Tool:** Vite (Fast HMR and building)
* **State Management:** Redux Toolkit (`@reduxjs/toolkit` & `react-redux` for global store)
* **Icons:** Lucide React (Vector SVG icons)
* **Styling:** Vanilla CSS (CSS Custom Variables, Flexbox, Grid, keyframe animations, media query responsiveness)

---

## 📁 Folder Structure

```text
src/
├── components/          # Modular UI components
│   ├── AdminDashboard   # Stats cards, orders log, inventory switches
│   ├── Cart             # Cart item list, subtotal calculations, promo fields
│   ├── Checkout         # Payment/address details form with regex validation
│   ├── Contact          # Contact form, catering requests, custom loading states
│   ├── Hero             # Promotional banners & core calls-to-action
│   └── Navbar           # Responsiveness toggles, theme switcher, cart counts
├── store/               # Redux Global State configuration
│   ├── index.js         # Combines cart and product slices
│   ├── cartSlice.js     # Cart updates, promo discounts, quantity controls
│   └── productSlice.js  # Inventory stock control, admin sales logs
├── App.jsx              # Main view manager & navigation routing
├── index.css            # Base typography, custom variables, layout definitions
└── main.jsx             # React DOM root and Redux provider wrapper
```

---

## ⚡ Installation & Local Run

Follow these steps to set up the project on your machine:

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/la-delice-bakery.git
   cd la-delice-bakery
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build for Production:**
   ```bash
   npm run build
   ```

---

## 💡 Key Talking Points for Interviews

When presenting this project in job interviews, you can discuss:
1. **Multi-Slice Store Communication:** How checking out from the `cart` slice dispatches actions to update the metrics and orders database list inside the `products/admin` slice.
2. **Dynamic UI Synchronization:** How toggling a product's stock availability in the Admin Panel immediately disables its shopping actions in the menu grid.
3. **Regex Validations & Simulation:** Custom validation rules implemented for credit cards (16 digits) and telephone numbers, along with React state toggles representing loading frames.
