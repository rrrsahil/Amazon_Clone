const PRODUCTS = [
    {
        id: 1,
        title: "Fresh Roasted Mixed Nuts (500g)",
        category: "home",
        categoryLabel: "Grocery & Gourmet",
        price: 699,
        mrp: 999,
        rating: 4.7,
        reviews: 1240,
        badge: "Best Seller",
        badgeClass: "best-seller",
        image: "assets/images/products/fresh-nuts.png",
        description: "Crunchy, lightly salted gourmet mix of almonds, cashews, walnuts, and pistachios packed fresh for everyday snacking."
    },
    {
        id: 2,
        title: "Mechanical RGB Gaming Keyboard",
        category: "gaming",
        categoryLabel: "Gaming Gear",
        price: 4499,
        mrp: 6499,
        rating: 4.8,
        reviews: 2890,
        badge: "31% Off",
        badgeClass: "",
        image: "assets/images/products/keyboard.jpg",
        description: "Tactile mechanical switches with customizable per-key RGB backlighting, aircraft-grade aluminum frame, and detachable USB-C cable."
    },
    {
        id: 3,
        title: "AMOLED Fitness Smart Watch",
        category: "electronics",
        categoryLabel: "Wearable Tech",
        price: 3999,
        mrp: 5999,
        rating: 4.6,
        reviews: 1854,
        badge: "Top Rated",
        badgeClass: "top-rated",
        image: "assets/images/products/smart-watch.png",
        description: "Always-on AMOLED display, 24/7 heart-rate & SpO2 monitoring, built-in GPS, and up to 10 days of battery life."
    },
    {
        id: 4,
        title: "Classic Fleece Pullover Hoodie",
        category: "fashion",
        categoryLabel: "Men's & Women's Fashion",
        price: 1499,
        mrp: 2499,
        rating: 4.5,
        reviews: 960,
        badge: "40% Off",
        badgeClass: "",
        image: "assets/images/products/hoodie.png",
        description: "Ultra-soft cotton-blend fleece hoodie with relaxed fit, kangaroo pocket, and ribbed cuffs for all-day comfort."
    },
    {
        id: 5,
        title: "Hydrating Daily Body Lotion",
        category: "home",
        categoryLabel: "Beauty & Personal Care",
        price: 549,
        mrp: 799,
        rating: 4.8,
        reviews: 3120,
        badge: "Best Seller",
        badgeClass: "best-seller",
        image: "assets/images/products/lotion.png",
        description: "Fast-absorbing, dermatologist-tested moisturizing lotion enriched with shea butter and vitamin E for 24-hour hydration."
    },
    {
        id: 6,
        title: "Pro Prime 50mm f/1.8 Camera Lens",
        category: "electronics",
        categoryLabel: "Camera & Optics",
        price: 19990,
        mrp: 24990,
        rating: 4.9,
        reviews: 742,
        badge: "Top Rated",
        badgeClass: "top-rated",
        image: "assets/images/products/camera-lens.jpg",
        description: "Sharp edge-to-edge optics with fast aperture for creamy bokeh portraits and crisp low-light photography."
    },
    {
        id: 7,
        title: "Minimalist Travel Backpack",
        category: "fashion",
        categoryLabel: "Bags & Luggage",
        price: 2299,
        mrp: 3499,
        rating: 4.7,
        reviews: 1530,
        badge: "34% Off",
        badgeClass: "",
        image: "assets/images/products/bag.png",
        description: "Water-resistant commuter backpack with padded 16-inch laptop sleeve, hidden anti-theft pocket, and ergonomic straps."
    },
    {
        id: 8,
        title: "Collectible Die-Cast Miniature",
        category: "home",
        categoryLabel: "Collectibles & Decor",
        price: 1299,
        mrp: 1799,
        rating: 4.6,
        reviews: 418,
        badge: "",
        badgeClass: "",
        image: "assets/images/products/miniature.jpg",
        description: "Precision-crafted display miniature with fine surface detailing, ideal for desk setups and collector shelves."
    },
    {
        id: 9,
        title: "Spatial Computing Vision Headset",
        category: "electronics",
        categoryLabel: "VR & Spatial Tech",
        price: 74990,
        mrp: 84990,
        rating: 4.8,
        reviews: 512,
        badge: "Featured",
        badgeClass: "top-rated",
        image: "assets/images/products/vision-pro.jpg",
        description: "Ultra-high-resolution micro-OLED displays, spatial audio, and intuitive eye-and-hand tracking for immersive workspaces."
    },
    {
        id: 10,
        title: "Digital FPV Smart Goggles",
        category: "electronics",
        categoryLabel: "Tech & Drones",
        price: 14999,
        mrp: 18999,
        rating: 4.5,
        reviews: 329,
        badge: "21% Off",
        badgeClass: "",
        image: "assets/images/products/digital-goggles.jpg",
        description: "Low-latency HD digital transmission goggles with adjustable diopters and lightweight breathable face foam."
    },
    {
        id: 11,
        title: "Active Noise-Cancelling Earbuds",
        category: "electronics",
        categoryLabel: "Audio",
        price: 4999,
        mrp: 7999,
        rating: 4.7,
        reviews: 4210,
        badge: "Best Seller",
        badgeClass: "best-seller",
        image: "assets/images/products/earbuds.jpg",
        description: "Hybrid ANC wireless earbuds with transparency mode, wireless charging case, and 32 hours total playback."
    },
    {
        id: 12,
        title: "Pro Max Flagship Smartphone",
        category: "electronics",
        categoryLabel: "Smartphones",
        price: 89999,
        mrp: 99999,
        rating: 4.9,
        reviews: 5890,
        badge: "Top Rated",
        badgeClass: "top-rated",
        image: "assets/images/products/iphone.jpg",
        description: "Pro-grade triple camera system, 120Hz OLED display, aerospace-grade titanium frame, and all-day battery life."
    },
    {
        id: 13,
        title: "Pro Esports Gaming Accessory Kit",
        category: "gaming",
        categoryLabel: "Gaming Gear",
        price: 3499,
        mrp: 4999,
        rating: 4.6,
        reviews: 1120,
        badge: "30% Off",
        badgeClass: "",
        image: "assets/images/products/gaming-accessories.jpg",
        description: "Complete competitive bundle with precision optical mouse, XL stitched desk mat, and braided cable bungee."
    },
    {
        id: 14,
        title: "Air-Cushion Running Sneakers",
        category: "fashion",
        categoryLabel: "Footwear",
        price: 3299,
        mrp: 4999,
        rating: 4.7,
        reviews: 2150,
        badge: "Best Seller",
        badgeClass: "best-seller",
        image: "assets/images/products/sneakers.png",
        description: "Breathable knit upper with responsive foam midsole and high-traction rubber outsole for daily runs and street wear."
    },
    {
        id: 15,
        title: "Studio Wireless Over-Ear Headset",
        category: "gaming",
        categoryLabel: "Audio & Gaming",
        price: 6499,
        mrp: 8999,
        rating: 4.8,
        reviews: 1780,
        badge: "28% Off",
        badgeClass: "",
        image: "assets/images/products/headset.png",
        description: "50mm neodymium drivers, memory-foam ear cushions, and detachable noise-isolating boom microphone."
    },
    {
        id: 16,
        title: "Comfort-Sole Casual Sandals",
        category: "fashion",
        categoryLabel: "Footwear",
        price: 1199,
        mrp: 1999,
        rating: 4.5,
        reviews: 840,
        badge: "40% Off",
        badgeClass: "",
        image: "assets/images/products/sandal.png",
        description: "Contoured arch-support footbed with adjustable straps and slip-resistant sole for effortless everyday wear."
    },
    {
        id: 17,
        title: "Ergonomic Wireless Gaming Mouse",
        category: "gaming",
        categoryLabel: "Gaming Gear",
        price: 2499,
        mrp: 3499,
        rating: 4.7,
        reviews: 1640,
        badge: "Best Seller",
        badgeClass: "best-seller",
        image: "assets/images/products/wireless-mouse.jpg",
        description: "Ultra-lightweight 26,000 DPI optical sensor wireless mouse with 80-hour battery life and low-latency 2.4GHz USB-C receiver."
    },
    {
        id: 18,
        title: "Portable Waterproof Bluetooth Speaker",
        category: "electronics",
        categoryLabel: "Audio",
        price: 3799,
        mrp: 5499,
        rating: 4.8,
        reviews: 2340,
        badge: "31% Off",
        badgeClass: "",
        image: "assets/images/products/bluetooth-speaker.jpg",
        description: "360-degree rich bass sound with IP67 waterproof woven fabric body, built-in mic, and 18-hour playtime."
    },
    {
        id: 19,
        title: "27-Inch 4K UHD Frameless Monitor",
        category: "electronics",
        categoryLabel: "Monitors & Displays",
        price: 26999,
        mrp: 34999,
        rating: 4.9,
        reviews: 980,
        badge: "Top Rated",
        badgeClass: "top-rated",
        image: "assets/images/products/monitor-4k.jpg",
        description: "IPS 4K UHD (3840x2160) display with 99% sRGB color accuracy, USB-C 65W power delivery, and ultra-thin bezels."
    },
    {
        id: 20,
        title: "Barista Espresso & Coffee Maker",
        category: "home",
        categoryLabel: "Home & Kitchen",
        price: 8499,
        mrp: 11999,
        rating: 4.6,
        reviews: 1415,
        badge: "29% Off",
        badgeClass: "",
        image: "assets/images/products/coffee-maker.jpg",
        description: "15-bar high-pressure stainless-steel espresso machine with milk frother wand and programmable brew control."
    }
];

// State
let activeCategory = "all";
let searchQuery = "";
let sortBy = "featured";
let currentSlide = 0;
let cart = [];
let activeModalProductId = null;

// DOM Elements
const productsGrid = document.getElementById("productsGrid");
const emptyState = document.getElementById("emptyState");
const resultCountText = document.getElementById("resultCountText");
const sectionTitle = document.getElementById("sectionTitle");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const sortSelect = document.getElementById("sortSelect");
const subNavBtns = document.querySelectorAll(".sub-nav-btn");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

// Carousel Elements
const slides = document.querySelectorAll(".carousel-slide");
const dots = document.querySelectorAll(".dot");
const prevSlideBtn = document.getElementById("prevSlideBtn");
const nextSlideBtn = document.getElementById("nextSlideBtn");
const heroCtas = document.querySelectorAll(".hero-cta");

// Cart Elements
const cartToggleBtn = document.getElementById("cartToggleBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartCountEl = document.getElementById("cartCount");
const cartDrawerCountEl = document.getElementById("cartDrawerCount");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const checkoutBtn = document.getElementById("checkoutBtn");

// Modal Elements
const quickViewModal = document.getElementById("quickViewModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalImg = document.getElementById("modalImg");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalRating = document.getElementById("modalRating");
const modalPrice = document.getElementById("modalPrice");
const modalMrp = document.getElementById("modalMrp");
const modalDiscount = document.getElementById("modalDiscount");
const modalDesc = document.getElementById("modalDesc");
const modalAddToCartBtn = document.getElementById("modalAddToCartBtn");

// Location & Toast
const locationBtn = document.getElementById("locationBtn");
const selectedLocation = document.getElementById("selectedLocation");
const toastEl = document.getElementById("toast");
let toastTimer = null;

/* =========================================
   Helpers
   ========================================= */
function formatINR(amount) {
    return `₹${amount.toLocaleString("en-IN")}`;
}

function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastEl.classList.add("hidden");
    }, 2400);
}

function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating - fullStars >= 0.5;
    let html = "";
    for (let i = 0; i < fullStars; i++) {
        html += '<i class="fa-solid fa-star" aria-hidden="true"></i>';
    }
    if (hasHalf) {
        html += '<i class="fa-solid fa-star-half-stroke" aria-hidden="true"></i>';
    }
    const empty = 5 - fullStars - (hasHalf ? 1 : 0);
    for (let i = 0; i < empty; i++) {
        html += '<i class="fa-regular fa-star" aria-hidden="true"></i>';
    }
    return html;
}

function getDiscountPercent(price, mrp) {
    return Math.round(((mrp - price) / mrp) * 100);
}

/* =========================================
   Product Filtering & Rendering
   ========================================= */
function getFilteredProducts() {
    let list = PRODUCTS.filter((product) => {
        const matchesCategory =
            activeCategory === "all" ||
            (activeCategory === "deals" && product.badge !== "") ||
            product.category === activeCategory;

        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
            !q ||
            product.title.toLowerCase().includes(q) ||
            product.categoryLabel.toLowerCase().includes(q) ||
            product.description.toLowerCase().includes(q);

        return matchesCategory && matchesSearch;
    });

    if (sortBy === "price-asc") {
        list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
        list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
        list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
}

function renderProducts() {
    const items = getFilteredProducts();
    resultCountText.textContent = `Showing ${items.length} product${items.length === 1 ? "" : "s"}`;

    if (items.length === 0) {
        productsGrid.innerHTML = "";
        emptyState.classList.remove("hidden");
        return;
    }

    emptyState.classList.add("hidden");
    productsGrid.innerHTML = items
        .map((p) => {
            const discount = getDiscountPercent(p.price, p.mrp);
            const badgeHtml = p.badge
                ? `<span class="product-badge ${p.badgeClass}">${p.badge}</span>`
                : "";

            return `
                <article class="product-card" data-id="${p.id}">
                    ${badgeHtml}
                    <div class="product-image-wrap" data-quick-view="${p.id}">
                        <img src="${p.image}" alt="${p.title}" decoding="async">
                    </div>
                    <div class="product-meta">
                        <span class="product-category">${p.categoryLabel}</span>
                        <h3 class="product-title" data-quick-view="${p.id}">${p.title}</h3>
                        <div class="product-rating">
                            <span class="stars" aria-label="${p.rating} out of 5 stars">${renderStars(p.rating)}</span>
                            <span class="rating-count">(${p.reviews.toLocaleString("en-IN")})</span>
                        </div>
                        <div class="product-price-row">
                            <span class="product-price">${formatINR(p.price)}</span>
                            <span class="product-mrp">${formatINR(p.mrp)}</span>
                            <span class="product-discount">-${discount}%</span>
                        </div>
                        <p class="prime-delivery"><i class="fa-solid fa-check" aria-hidden="true"></i> FREE Delivery</p>
                    </div>
                    <div class="product-actions">
                        <button type="button" class="btn-primary" data-add-cart="${p.id}">Add to Cart</button>
                        <button type="button" class="btn-secondary" data-quick-view="${p.id}">Quick View</button>
                    </div>
                </article>
            `;
        })
        .join("");
}

function setCategory(cat) {
    activeCategory = cat;
    subNavBtns.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.filter === cat);
    });

    const titleMap = {
        all: "Featured Products",
        deals: "Today's Deals",
        electronics: "Electronics & Tech",
        fashion: "Fashion & Footwear",
        gaming: "Gaming & Creator Gear",
        home: "Home, Grocery & Beauty"
    };
    sectionTitle.textContent = titleMap[cat] || "Featured Products";

    if (cat !== "deals") {
        categorySelect.value = cat;
    }
    renderProducts();
}

/* =========================================
   Carousel
   ========================================= */
function goToSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
}

let carouselTimer = setInterval(() => goToSlide(currentSlide + 1), 5500);

function resetCarouselTimer() {
    clearInterval(carouselTimer);
    carouselTimer = setInterval(() => goToSlide(currentSlide + 1), 5500);
}

prevSlideBtn.addEventListener("click", () => {
    goToSlide(currentSlide - 1);
    resetCarouselTimer();
});

nextSlideBtn.addEventListener("click", () => {
    goToSlide(currentSlide + 1);
    resetCarouselTimer();
});

dots.forEach((dot) => {
    dot.addEventListener("click", () => {
        goToSlide(Number(dot.dataset.slide));
        resetCarouselTimer();
    });
});

heroCtas.forEach((btn) => {
    btn.addEventListener("click", () => {
        setCategory(btn.dataset.heroFilter);
        document.getElementById("productsSection").scrollIntoView({ behavior: "smooth" });
    });
});

/* =========================================
   Shopping Cart
   ========================================= */
function addToCart(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = cart.find((item) => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateCartUI();
    showToast(`Added "${product.title}" to cart`);
}

function changeCartQty(productId, delta) {
    const item = cart.find((i) => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter((i) => i.id !== productId);
    }
    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter((i) => i.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCountEl.textContent = totalCount;
    cartDrawerCountEl.textContent = totalCount;
    cartSubtotalEl.textContent = formatINR(subtotal);

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <i class="fa-solid fa-cart-arrow-down" aria-hidden="true"></i>
                <p>Your Amazon Cart is empty.</p>
            </div>
        `;
        return;
    }

    cartItemsContainer.innerHTML = cart
        .map(
            (item) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <span class="cart-item-title">${item.title}</span>
                    <span class="cart-item-price">${formatINR(item.price * item.qty)}</span>
                    <div class="cart-item-controls">
                        <button type="button" class="qty-btn" data-qty-dec="${item.id}" aria-label="Decrease quantity">-</button>
                        <span>${item.qty}</span>
                        <button type="button" class="qty-btn" data-qty-inc="${item.id}" aria-label="Increase quantity">+</button>
                        <button type="button" class="remove-btn" data-remove="${item.id}">Remove</button>
                    </div>
                </div>
            </div>
        `
        )
        .join("");
}

function openCart() {
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    cartBackdrop.classList.remove("hidden");
}

function closeCart() {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    cartBackdrop.classList.add("hidden");
}

/* =========================================
   Quick-View Modal
   ========================================= */
function openQuickView(productId) {
    const p = PRODUCTS.find((item) => item.id === productId);
    if (!p) return;
    activeModalProductId = p.id;
    modalImg.src = p.image;
    modalImg.alt = p.title;
    modalCategory.textContent = p.categoryLabel;
    modalTitle.textContent = p.title;
    modalRating.innerHTML = `<span class="stars">${renderStars(p.rating)}</span> <span class="rating-count">${p.rating} (${p.reviews.toLocaleString("en-IN")} reviews)</span>`;
    modalPrice.textContent = formatINR(p.price);
    modalMrp.textContent = formatINR(p.mrp);
    modalDiscount.textContent = `-${getDiscountPercent(p.price, p.mrp)}%`;
    modalDesc.textContent = p.description;
    quickViewModal.classList.remove("hidden");
}

function closeQuickView() {
    quickViewModal.classList.add("hidden");
    activeModalProductId = null;
}

/* =========================================
   Event Listeners
   ========================================= */
searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    searchQuery = searchInput.value;
    activeCategory = categorySelect.value;
    setCategory(activeCategory);
    document.getElementById("productsSection").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    renderProducts();
});

categorySelect.addEventListener("change", () => {
    setCategory(categorySelect.value);
});

sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    renderProducts();
});

subNavBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        setCategory(btn.dataset.filter);
    });
});

resetFiltersBtn.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    sortBy = "featured";
    sortSelect.value = "featured";
    setCategory("all");
});

productsGrid.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-cart]");
    if (addBtn) {
        addToCart(Number(addBtn.dataset.addCart));
        return;
    }
    const quickBtn = e.target.closest("[data-quick-view]");
    if (quickBtn) {
        openQuickView(Number(quickBtn.dataset.quickView));
    }
});

cartItemsContainer.addEventListener("click", (e) => {
    const decBtn = e.target.closest("[data-qty-dec]");
    if (decBtn) {
        changeCartQty(Number(decBtn.dataset.qtyDec), -1);
        return;
    }
    const incBtn = e.target.closest("[data-qty-inc]");
    if (incBtn) {
        changeCartQty(Number(incBtn.dataset.qtyInc), 1);
        return;
    }
    const remBtn = e.target.closest("[data-remove]");
    if (remBtn) {
        removeFromCart(Number(remBtn.dataset.remove));
    }
});

cartToggleBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("Your cart is empty!");
        return;
    }
    showToast("Order placed successfully! Thank you for shopping.");
    cart = [];
    updateCartUI();
    closeCart();
});

closeModalBtn.addEventListener("click", closeQuickView);
quickViewModal.addEventListener("click", (e) => {
    if (e.target === quickViewModal) closeQuickView();
});

modalAddToCartBtn.addEventListener("click", () => {
    if (activeModalProductId !== null) {
        addToCart(activeModalProductId);
        closeQuickView();
    }
});

locationBtn.addEventListener("click", () => {
    const countries = ["India", "United States", "United Kingdom", "Canada"];
    const nextIndex = (countries.indexOf(selectedLocation.textContent) + 1) % countries.length;
    selectedLocation.textContent = countries[nextIndex];
    showToast(`Delivery location updated to ${countries[nextIndex]}`);
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeCart();
        closeQuickView();
    }
});

document.querySelector(".back-to-top")?.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Initial Render
renderProducts();
updateCartUI();
