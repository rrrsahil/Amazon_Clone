# Amazon Clone — Responsive E-Commerce Storefront

A responsive, modern **E-Commerce Web Application** inspired by Amazon featuring a curated catalog of **20 products priced in Indian Rupees (`₹`)**, a high-resolution hero carousel, live search and category filtering, an interactive shopping cart drawer, product quick-view modal, and Font Awesome 6 iconography.

---

## Table of Contents

- [Overview](#overview)
- [Live Demo](#live-demo)
- [Screenshots](#screenshots)
- [Features](#features)
- [Product Categories](#product-categories)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [How to Use](#how-to-use)
- [License](#license)
- [Author](#author)

---

## Overview

**Amazon Clone** separates semantic markup (`index.html`), responsive design tokens and layout (`css/styles.css`), and interactive storefront logic (`js/app.js`) with organized media assets under `assets/images/`.

Every product card uses uncropped studio framing (`object-fit: contain` inside a padded `#f7f8fa` container) so all 20 products are clearly visible across desktop, tablet, and mobile viewports, with instant client-side search, sorting, quick-view inspection, and cart management.

---

## Live Demo

- **Live Link:** [Visit Amazon Clone Live](https://your-live-demo-link.com) <!-- Replace with your deployed URL -->

---

## Screenshots

### Full Catalog View (20 Products in INR `₹`)

![Amazon Clone Desktop Full](screenshots/desktop-full.png)

---

## Features

- **Sticky Amazon-Style Header:** Includes brand logo, interactive delivery location switcher, department-scoped search bar, and live cart badge counter.
- **High-Resolution Hero Carousel:** Auto-advancing 3-slide promotional banner (`hero-tech.jpg`, `hero-fashion.jpg`, `hero-gaming.jpg`) with arrow controls, dot indicators, and category CTA buttons.
- **20 Curated Products in INR (`₹`):** Formatted using `en-IN` numbering (`₹699` to `₹89,999`) with MRP strikethrough, discount percentages, star ratings, review counts, and deal badges (`Best Seller`, `Top Rated`, `Featured`, `% Off`).
- **Uncropped Product Photography:** Clean `object-fit: contain` product containers with smooth hover zoom so no product details are cut off.
- **Live Search, Filter & Sort:** Filter by department (`All`, `Today's Deals`, `Electronics`, `Fashion`, `Gaming`, `Home & Beauty`), search in real time, and sort by Featured, Price (Low to High / High to Low), or Customer Rating.
- **Interactive Shopping Cart Drawer:** Slide-over cart with add/remove, quantity `+/-` controls, live `₹` subtotal calculation, and checkout confirmation toast.
- **Quick-View Modal & Smooth Back-to-Top:** Inspect product details in a modal or jump smoothly back to the top from the footer.

---

## Product Categories

| Category | Sample Products | Price Range (`₹`) |
|---|---|---|
| **Electronics** | Pro Max Flagship Smartphone, 27-Inch 4K UHD Monitor, Camera Lens, Smart Watch, Earbuds, Bluetooth Speaker | `₹3,799` – `₹89,999` |
| **Gaming** | Mechanical RGB Keyboard, Ergonomic Wireless Mouse, Studio Headset, Esports Kit | `₹2,499` – `₹6,499` |
| **Fashion** | Classic Fleece Hoodie, Minimalist Backpack, Air-Cushion Sneakers, Casual Sandals | `₹1,199` – `₹3,299` |
| **Home & Beauty** | Barista Espresso Coffee Maker, Fresh Roasted Nuts, Hydrating Body Lotion, Collectible Miniature | `₹549` – `₹8,499` |

---

## Tech Stack

- **Markup:** Semantic HTML5
- **Styling:** CSS3 (CSS Grid, Flexbox, CSS Custom Properties, Responsive Media Queries)
- **Interactivity:** Vanilla JavaScript (ES6+, DOM state management, `en-IN` currency formatting)
- **Typography & Icons:** Google Fonts (`Inter`) & Font Awesome 6 (CDN)

---

## Project Structure

```text
Amazon_Clone/
│
├── index.html                  # Main semantic HTML5 storefront
├── LICENSE                     # MIT License
├── README.md                   # Project documentation
│
├── css/
│   └── styles.css              # Responsive storefront, modal & drawer styles
│
├── js/
│   └── app.js                  # 20-product INR catalog, filters, cart & carousel logic
│
├── screenshots/
│   ├── desktop-home.png        # Desktop hero & top products screenshot
│   ├── desktop-full.png        # Full 20-card catalog screenshot
│   └── mobile-view.png         # Mobile responsive screenshot
│
└── assets/
    └── images/
        ├── brand/              # Amazon logo & favicon assets
        ├── banners/            # High-resolution hero carousel banners
        └── products/           # 20 studio product images
```

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/rrrsahil/Amazon_Clone.git
cd Amazon_Clone
```

### 2. Run locally

Open `index.html` directly in your browser, or start a local static server:

```bash
python -m http.server 8080
```

Then visit `http://127.0.0.1:8080` in your browser.

---

## How to Use

1. Browse the hero carousel or click any quick-category pill (`Today's Deals`, `Electronics`, `Fashion`, `Gaming`, `Home & Beauty`).
2. Use the top search bar or **Sort by** dropdown to find products by keyword, price, or rating.
3. Click **Quick View** or any product image to inspect full details in the modal.
4. Click **Add to Cart** and open the **Cart** drawer in the top-right corner to adjust quantities or complete checkout.

---

## License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

## Author

**Alok Pandit**

- GitHub: [@rrrsahil](https://github.com/rrrsahil)
