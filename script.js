/* =========================================
   PRODUCT DATABASE
========================================= */

const FALLBACK_IMAGE =
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85";

const products = [
    {
        id: 1,
        title: "Nexus Aurora RGB Desk Lamp",
        category: "RGB",
        price: 1299,
        oldPrice: 1699,
        rating: 4.9,
        reviews: 128,
        discount: 24,
        badge: "ÇOK SATAN",
        description:
            "16.7 milyon renk desteğine sahip premium RGB masa lambası. Gaming setup'ınız için dinamik aydınlatma deneyimi sunar.",
        image:
            "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 2,
        title: "Titan XL RGB Gaming Mousepad",
        category: "Mousepad",
        price: 899,
        oldPrice: 1199,
        rating: 4.8,
        reviews: 94,
        discount: 25,
        badge: "YENİ",
        description:
            "900x400 mm geniş yüzey, düşük sürtünmeli özel kumaş ve çevresel RGB aydınlatma.",
        image:
            "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 3,
        title: "Pulse Pro Wireless Gaming Headset",
        category: "Kulaklık",
        price: 2499,
        oldPrice: 3199,
        rating: 4.9,
        reviews: 211,
        discount: 22,
        badge: "PREMIUM",
        description:
            "7.1 sanal surround ses, düşük gecikmeli kablosuz bağlantı ve 40 saate kadar pil ömrü.",
        image:
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 4,
        title: "Volt RGB Headset Stand",
        category: "Stand",
        price: 749,
        oldPrice: 999,
        rating: 4.7,
        reviews: 72,
        discount: 25,
        badge: "",
        description:
            "Alüminyum gövde, RGB ışıklandırma ve masa altı kablo yönetimi için entegre USB bağlantıları.",
        image:
            "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 5,
        title: "Nexus Control Center",
        category: "Masa",
        price: 1199,
        oldPrice: 1499,
        rating: 4.8,
        reviews: 56,
        discount: 20,
        badge: "YENİ",
        description:
            "Telefon, kulaklık, controller ve aksesuarlarınızı düzenlemek için modüler masa üstü organizer.",
        image:
            "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 6,
        title: "Neon Flow RGB Light Bar",
        category: "RGB",
        price: 1599,
        oldPrice: 1999,
        rating: 4.9,
        reviews: 84,
        discount: 20,
        badge: "ÇOK SATAN",
        description:
            "Ekran senkronizasyonu destekli RGB light bar ile setup'ınızda mükemmel ambiyans oluşturun.",
        image:
            "https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 7,
        title: "Shadow Control XXL Desk Mat",
        category: "Mousepad",
        price: 699,
        oldPrice: 899,
        rating: 4.8,
        reviews: 168,
        discount: 22,
        badge: "",
        description:
            "XXL geniş yüzey, suya dayanıklı kaplama ve kaymaz kauçuk taban.",
        image:
            "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 8,
        title: "Core RGB Cable Station",
        category: "Kablo",
        price: 449,
        oldPrice: 649,
        rating: 4.6,
        reviews: 49,
        discount: 30,
        badge: "FIRSAT",
        description:
            "Dağınık kabloları tek bir merkezde toplayan kompakt ve şık kablo yönetim istasyonu.",
        image:
            "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 9,
        title: "Specter RGB Controller Dock",
        category: "Masa",
        price: 949,
        oldPrice: 1199,
        rating: 4.7,
        reviews: 37,
        discount: 21,
        badge: "",
        description:
            "Controller ve mobil cihazlar için RGB aydınlatmalı premium masa standı.",
        image:
            "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 10,
        title: "Phantom USB Gaming Hub",
        category: "Masa",
        price: 849,
        oldPrice: 1099,
        rating: 4.8,
        reviews: 63,
        discount: 23,
        badge: "YENİ",
        description:
            "Masa üzerinde hızlı erişim için 7 portlu USB hub ve premium alüminyum gövde.",
        image:
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 11,
        title: "Vortex RGB Ambient Tube",
        category: "RGB",
        price: 1899,
        oldPrice: 2399,
        rating: 4.9,
        reviews: 91,
        discount: 21,
        badge: "PREMIUM",
        description:
            "Setup arkasında etkileyici ortam aydınlatması oluşturmak için adreslenebilir RGB tüp.",
        image:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85"
    },
    {
        id: 12,
        title: "Zenith Aluminum Headset Hanger",
        category: "Stand",
        price: 599,
        oldPrice: 799,
        rating: 4.7,
        reviews: 45,
        discount: 25,
        badge: "",
        description:
            "Kulaklığınızı güvenli şekilde saklamak için minimalist alüminyum masa altı kulaklık askısı.",
        image:
            "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=85"
    }
];

/* =========================================
   STATE
========================================= */

let cart = JSON.parse(localStorage.getItem("nexusCart")) || [];
let favorites = JSON.parse(localStorage.getItem("nexusFavorites")) || [];
let currentUser = JSON.parse(localStorage.getItem("nexusUser")) || null;

let selectedCategories = [];
let selectedRating = null;
let maxPrice = 5000;
let onlyFavorites = false;

let displayedProducts = 6;

let currentQuickViewProduct = null;
let quickQuantity = 1;

/* =========================================
   DOM
========================================= */

const productGrid = document.getElementById("productGrid");
const productResultCount = document.getElementById("productResultCount");

const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const continueShopping = document.getElementById("continueShopping");
const checkoutBtn = document.getElementById("checkoutBtn");

const overlay = document.getElementById("overlay");

const cartBody = document.getElementById("cartBody");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");

const favoriteCount = document.getElementById("favoriteCount");

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

const quickViewModal = document.getElementById("quickViewModal");
const closeQuickView = document.getElementById("closeQuickView");

const accountModal = document.getElementById("accountModal");
const checkoutModal = document.getElementById("checkoutModal");

const toastContainer = document.getElementById("toastContainer");

/* =========================================
   INIT
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    updateCart();
    updateFavoriteCount();
    updateAccountUI();

    setupCategories();
    setupFilters();
    setupSearch();
    setupHeader();
    setupCart();
    setupCheckout();
    setupQuickView();
    setupAccount();
    setupNewsletter();

    startCountdown();
});

/* =========================================
   HELPERS
========================================= */

function formatPrice(price) {
    return new Intl.NumberFormat("tr-TR").format(price) + " TL";
}

function getProduct(id) {
    return products.find(product => product.id === Number(id));
}

function saveCart() {
    localStorage.setItem("nexusCart", JSON.stringify(cart));
}

function saveFavorites() {
    localStorage.setItem("nexusFavorites", JSON.stringify(favorites));
}

function saveUser() {
    if (currentUser) {
        localStorage.setItem("nexusUser", JSON.stringify(currentUser));
    } else {
        localStorage.removeItem("nexusUser");
    }
}

function closeAllDrawers() {
    cartDrawer.classList.remove("active");
    document.getElementById("filterSidebar").classList.remove("active");
    overlay.classList.remove("active");
}

/* =========================================
   PRODUCT FILTERING
========================================= */

function getFilteredProducts() {
    let filtered = [...products];

    if (onlyFavorites) {
        filtered = filtered.filter(product => favorites.includes(product.id));
    }

    if (selectedCategories.length > 0) {
        filtered = filtered.filter(product =>
            selectedCategories.includes(product.category)
        );
    }

    if (maxPrice < 5000) {
        filtered = filtered.filter(product => product.price <= maxPrice);
    }

    if (selectedRating) {
        filtered = filtered.filter(
            product => product.rating >= Number(selectedRating)
        );
    }

    const searchTerm = searchInput.value.trim().toLowerCase();

    if (searchTerm) {
        filtered = filtered.filter(
            product =>
                product.title.toLowerCase().includes(searchTerm) ||
                product.category.toLowerCase().includes(searchTerm)
        );
    }

    return filtered;
}

/* =========================================
   PRODUCT SORTING
========================================= */

function sortProducts(list) {
    const sort = document.getElementById("sortSelect").value;

    switch (sort) {
        case "price-low":
            return list.sort((a, b) => a.price - b.price);
        case "price-high":
            return list.sort((a, b) => b.price - a.price);
        case "rating":
            return list.sort((a, b) => b.rating - a.rating);
        case "discount":
            return list.sort((a, b) => b.discount - a.discount);
        default:
            return list;
    }
}

/* =========================================
   RENDER PRODUCTS
========================================= */

function renderProducts() {
    let filtered = getFilteredProducts();
    filtered = sortProducts(filtered);

    const visibleProducts = filtered.slice(0, displayedProducts);

    productResultCount.textContent = `${filtered.length} ürün gösteriliyor`;
    productGrid.innerHTML = "";

    const loadMoreBtn = document.getElementById("loadMoreBtn");

    if (visibleProducts.length === 0) {
        productGrid.innerHTML = `
            <div class="empty-products">
                <i class="fa-solid fa-box-open"></i>
                <h3>Ürün bulunamadı</h3>
                <p>Filtreleri değiştirerek veya temizleyerek tekrar deneyebilirsin.</p>
            </div>
        `;
        loadMoreBtn.style.display = "none";
        renderActiveFilters();
        return;
    }

    visibleProducts.forEach(product => {
        productGrid.appendChild(createProductCard(product));
    });

    loadMoreBtn.style.display =
        filtered.length > displayedProducts ? "inline-flex" : "none";

    renderActiveFilters();
}

/* =========================================
   PRODUCT CARD
========================================= */

function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";

    const isFavorite = favorites.includes(product.id);

    card.innerHTML = `
        <div class="product-image">
            <img
                src="${product.image}"
                alt="${product.title}"
                loading="lazy"
                onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
            >

            <div class="product-labels">
                ${
                    product.badge
                        ? `<span class="product-label new">${product.badge}</span>`
                        : ""
                }
                ${
                    product.discount
                        ? `<span class="product-label sale">-${product.discount}%</span>`
                        : ""
                }
            </div>

            <div class="product-actions">
                <button
                    class="product-action-btn favorite ${isFavorite ? "active" : ""}"
                    data-action="favorite"
                    data-id="${product.id}"
                    title="Favorilere ekle"
                >
                    <i class="${isFavorite ? "fa-solid" : "fa-regular"} fa-heart"></i>
                </button>

                <button
                    class="product-action-btn"
                    data-action="quick"
                    data-id="${product.id}"
                    title="Hızlı görüntüle"
                >
                    <i class="fa-solid fa-eye"></i>
                </button>
            </div>

            <button
                class="quick-view-btn"
                data-action="quick"
                data-id="${product.id}"
            >
                <i class="fa-solid fa-magnifying-glass"></i>
                Hızlı İncele
            </button>
        </div>

        <div class="product-content">
            <span class="product-category">${product.category}</span>

            <h3 class="product-title">${product.title}</h3>

            <div class="product-rating">
                <span class="stars">${generateStars(product.rating)}</span>
                <span>${product.rating}</span>
                <span>(${product.reviews})</span>
            </div>

            <div class="product-bottom">
                <div class="price-box">
                    <del>${formatPrice(product.oldPrice)}</del>
                    <strong>${formatPrice(product.price)}</strong>
                </div>

                <button
                    class="add-cart-btn"
                    data-action="cart"
                    data-id="${product.id}"
                    title="Sepete ekle"
                >
                    <i class="fa-solid fa-plus"></i>
                </button>
            </div>
        </div>
    `;

    card.addEventListener("click", event => {
        const actionElement = event.target.closest("[data-action]");
        if (!actionElement) return;

        const action = actionElement.dataset.action;
        const id = Number(actionElement.dataset.id);

        if (action === "cart") {
            addToCart(id);
        } else if (action === "favorite") {
            toggleFavorite(id);
        } else if (action === "quick") {
            openQuickView(id);
        }
    });

    return card;
}

/* =========================================
   STARS
========================================= */

function generateStars(rating) {
    let result = "";
    const rounded = Math.round(rating);

    for (let i = 1; i <= 5; i++) {
        result += i <= rounded ? "★" : "☆";
    }
    return result;
}

/* =========================================
   CART
========================================= */

function getCartTotals() {
    const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);
    const subtotal = cart.reduce((total, item) => {
        const product = getProduct(item.id);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);

    const shipping = subtotal >= 1500 || subtotal === 0 ? 0 : 79;
    return {
        totalQuantity,
        subtotal,
        shipping,
        grandTotal: subtotal + shipping
    };
}

function addToCart(id, quantity = 1) {
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ id, quantity });
    }

    saveCart();
    updateCart();

    showToast("Sepete eklendi", `${getProduct(id).title} sepete eklendi.`);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCart();
    showToast("Ürün kaldırıldı", "Ürün sepetten kaldırıldı.");
}

function changeCartQuantity(id, amount) {
    const item = cart.find(item => item.id === id);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(id);
        return;
    }

    saveCart();
    updateCart();
}

function updateCart() {
    const { totalQuantity, subtotal } = getCartTotals();

    cartCount.textContent = totalQuantity;
    cartSubtotal.textContent = formatPrice(subtotal);

    const shippingNotice = document.getElementById("shippingNotice");
    if (subtotal >= 1500) {
        shippingNotice.innerHTML = `<i class="fa-solid fa-circle-check"></i> Tebrikler! Ücretsiz kargo kazandın.`;
    } else if (subtotal > 0) {
        shippingNotice.innerHTML = `<i class="fa-solid fa-truck-fast"></i> Ücretsiz kargo için ${formatPrice(1500 - subtotal)} daha ekle.`;
    } else {
        shippingNotice.innerHTML = `<i class="fa-solid fa-truck-fast"></i> 1.500 TL üzeri ücretsiz kargo`;
    }

    renderCartItems();
}

function renderCartItems() {
    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-bag-shopping"></i>
                <h3>Sepetin boş</h3>
                <p>Favori ürünlerini sepete eklemeye başla.</p>
            </div>
        `;
        return;
    }

    cartBody.innerHTML = "";

    cart.forEach(item => {
        const product = getProduct(item.id);
        if (!product) return;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.title}"
                class="cart-item-img"
                onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
            >

            <div class="cart-item-info">
                <h4>${product.title}</h4>
                <span>${formatPrice(product.price)}</span>

                <div class="cart-quantity">
                    <button data-cart-action="minus" data-id="${product.id}">-</button>
                    <span>${item.quantity}</span>
                    <button data-cart-action="plus" data-id="${product.id}">+</button>
                </div>
            </div>

            <div class="cart-item-side">
                <strong>${formatPrice(product.price * item.quantity)}</strong>
                <button class="remove-cart-item" data-cart-action="remove" data-id="${product.id}">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;

        cartBody.appendChild(cartItem);
    });
}

/* =========================================
   CART & CHECKOUT EVENTS
========================================= */

function setupCart() {
    cartBtn.addEventListener("click", () => {
        cartDrawer.classList.add("active");
        overlay.classList.add("active");
    });

    closeCart.addEventListener("click", closeAllDrawers);
    continueShopping.addEventListener("click", closeAllDrawers);
    overlay.addEventListener("click", closeAllDrawers);

    cartBody.addEventListener("click", event => {
        const element = event.target.closest("[data-cart-action]");
        if (!element) return;

        const id = Number(element.dataset.id);
        const action = element.dataset.cartAction;

        if (action === "plus") changeCartQuantity(id, 1);
        if (action === "minus") changeCartQuantity(id, -1);
        if (action === "remove") removeFromCart(id);
    });

    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            showToast("Sepet boş", "Ödeme için önce sepetine ürün eklemelisin.");
            return;
        }

        const { grandTotal } = getCartTotals();
        document.getElementById("checkoutTotalAmount").textContent = formatPrice(grandTotal);

        if (currentUser && currentUser.name) {
            document.getElementById("cardHolder").value = currentUser.name.toUpperCase();
        }

        document.getElementById("checkoutFormView").style.display = "block";
        document.getElementById("checkoutSuccessView").style.display = "none";

        closeAllDrawers();
        checkoutModal.classList.add("active");
    });
}

function setupCheckout() {
    const closeCheckout = document.getElementById("closeCheckout");
    const paymentForm = document.getElementById("paymentForm");
    const cardNumberInput = document.getElementById("cardNumber");
    const cardExpiryInput = document.getElementById("cardExpiry");
    const cardCvvInput = document.getElementById("cardCvv");
    const finishOrderBtn = document.getElementById("finishOrderBtn");

    closeCheckout.addEventListener("click", () => closeModal(checkoutModal));

    checkoutModal.addEventListener("click", event => {
        if (event.target === checkoutModal) closeModal(checkoutModal);
    });

    // Kart numarasını 4'lü gruplar halinde formatla
    cardNumberInput.addEventListener("input", event => {
        let value = event.target.value.replace(/\D/g, "").substring(0, 16);
        event.target.value = value.replace(/(\d{4})(?=\d)/g, "$1 ");
    });

    // Son kullanma tarihini AA/YY formatla
    cardExpiryInput.addEventListener("input", event => {
        let value = event.target.value.replace(/\D/g, "").substring(0, 4);
        if (value.length >= 3) {
            value = value.substring(0, 2) + "/" + value.substring(2);
        }
        event.target.value = value;
    });

    // CVV sadece rakam
    cardCvvInput.addEventListener("input", event => {
        event.target.value = event.target.value.replace(/\D/g, "").substring(0, 3);
    });

    paymentForm.addEventListener("submit", event => {
        event.preventDefault();

        const rawCard = cardNumberInput.value.replace(/\s/g, "");
        if (rawCard.length < 16) {
            showToast("Hatalı Kart", "Lütfen 16 haneli kart numaranı eksiksiz gir.");
            return;
        }

        if (cardExpiryInput.value.length < 5 || cardCvvInput.value.length < 3) {
            showToast("Eksik Bilgi", "Son kullanma tarihi ve CVV alanlarını kontrol et.");
            return;
        }

        const randomOrderCode = "#NX-" + Math.floor(100000 + Math.random() * 900000);
        document.getElementById("orderNumberDisplay").textContent = randomOrderCode;

        cart = [];
        saveCart();
        updateCart();
        paymentForm.reset();

        document.getElementById("checkoutFormView").style.display = "none";
        document.getElementById("checkoutSuccessView").style.display = "block";

        showToast("Ödeme Tamamlandı", `${randomOrderCode} numaralı siparişin alındı.`);
    });

    finishOrderBtn.addEventListener("click", () => {
        closeModal(checkoutModal);
    });
}

/* =========================================
   FAVORITES
========================================= */

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
        showToast("Favorilerden çıkarıldı", "Ürün favorilerinden kaldırıldı.");
    } else {
        favorites.push(id);
        showToast("Favorilere eklendi", "Ürün favorilerine eklendi.");
    }

    saveFavorites();
    updateFavoriteCount();
    renderProducts();
}

function updateFavoriteCount() {
    favoriteCount.textContent = favorites.length;
}

document.getElementById("favoriteHeaderBtn").addEventListener("click", () => {
    if (favorites.length === 0 && !onlyFavorites) {
        showToast("Favoriler", "Henüz favori ürünün bulunmuyor.");
        return;
    }

    onlyFavorites = !onlyFavorites;
    document.getElementById("favoriteHeaderBtn").classList.toggle("active", onlyFavorites);
    displayedProducts = 12;
    renderProducts();

    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
    showToast(
        "Favoriler",
        onlyFavorites ? "Sadece favori ürünlerin gösteriliyor." : "Tüm ürünler gösteriliyor."
    );
});

/* =========================================
   QUICK VIEW
========================================= */

function setupQuickView() {
    closeQuickView.addEventListener("click", () => closeModal(quickViewModal));

    quickViewModal.addEventListener("click", event => {
        if (event.target === quickViewModal) closeModal(quickViewModal);
    });

    document.getElementById("quickMinus").addEventListener("click", () => {
        quickQuantity = Math.max(1, quickQuantity - 1);
        updateQuickQuantity();
    });

    document.getElementById("quickPlus").addEventListener("click", () => {
        quickQuantity++;
        updateQuickQuantity();
    });

    document.getElementById("quickColorOptions").addEventListener("click", event => {
        const btn = event.target.closest(".color-option");
        if (!btn) return;
        document.querySelectorAll(".color-option").forEach(el => el.classList.remove("active"));
        btn.classList.add("active");
    });

    document.getElementById("quickAddCart").addEventListener("click", () => {
        if (!currentQuickViewProduct) return;
        addToCart(currentQuickViewProduct.id, quickQuantity);
        closeModal(quickViewModal);
    });
}

function openQuickView(id) {
    const product = getProduct(id);
    if (!product) return;

    currentQuickViewProduct = product;
    quickQuantity = 1;

    const imgEl = document.getElementById("quickViewImage");
    imgEl.src = product.image;
    imgEl.alt = product.title;
    imgEl.onerror = () => {
        imgEl.src = FALLBACK_IMAGE;
    };

    document.getElementById("quickViewTitle").textContent = product.title;
    document.getElementById("quickViewCategory").textContent = product.category;
    document.getElementById("quickViewRating").textContent = product.rating;
    document.getElementById("quickViewReviews").textContent = `${product.reviews} değerlendirme`;
    document.getElementById("quickViewDescription").textContent = product.description;
    document.getElementById("quickViewOldPrice").textContent = formatPrice(product.oldPrice);
    document.getElementById("quickViewPrice").textContent = formatPrice(product.price);
    document.getElementById("quickViewSale").textContent = `-${product.discount}%`;

    updateQuickQuantity();
    quickViewModal.classList.add("active");
}

function updateQuickQuantity() {
    document.getElementById("quickQuantity").textContent = quickQuantity;
}

function closeModal(modal) {
    modal.classList.remove("active");
}

/* =========================================
   CATEGORY SYSTEM
========================================= */

function setupCategories() {
    const categoryMenuBtn = document.getElementById("categoryMenuBtn");
    const categoryDropdown = document.getElementById("categoryDropdown");

    categoryMenuBtn.addEventListener("click", event => {
        event.stopPropagation();
        categoryDropdown.classList.toggle("active");
    });

    document.addEventListener("click", () => {
        categoryDropdown.classList.remove("active");
    });

    categoryDropdown.addEventListener("click", event => {
        const button = event.target.closest("[data-category]");
        if (!button) return;

        selectSingleCategory(button.dataset.category);
        categoryDropdown.classList.remove("active");
        document.getElementById("products").scrollIntoView({ behavior: "smooth" });
    });

    document.querySelectorAll(".category-card").forEach(card => {
        card.addEventListener("click", () => {
            selectSingleCategory(card.dataset.category);
            document.getElementById("products").scrollIntoView({ behavior: "smooth" });
        });
    });

    document.querySelectorAll("[data-category-link]").forEach(link => {
        link.addEventListener("click", () => {
            selectSingleCategory(link.dataset.categoryLink);
        });
    });

    document.getElementById("allCategoriesBtn").addEventListener("click", () => {
        selectSingleCategory("Tümü");
        document.getElementById("products").scrollIntoView({ behavior: "smooth" });
    });
}

function selectSingleCategory(category) {
    onlyFavorites = false;
    document.getElementById("favoriteHeaderBtn").classList.remove("active");

    if (category === "Tümü") {
        selectedCategories = [];
    } else {
        selectedCategories = [category];
    }

    displayedProducts = 6;
    updateCategoryCheckboxes();
    renderProducts();
}

/* =========================================
   FILTERS & VIEW TOGGLE
========================================= */

function setupFilters() {
    document.querySelectorAll(".category-filter").forEach(input => {
        input.addEventListener("change", () => {
            selectedCategories = Array.from(
                document.querySelectorAll(".category-filter:checked")
            ).map(checkbox => checkbox.value);

            displayedProducts = 6;
            renderProducts();
        });
    });

    document.querySelectorAll('input[name="rating"]').forEach(input => {
        input.addEventListener("change", () => {
            selectedRating = input.value;
            displayedProducts = 6;
            renderProducts();
        });
    });

    const priceRange = document.getElementById("priceRange");
    priceRange.addEventListener("input", () => {
        maxPrice = Number(priceRange.value);
        document.getElementById("maxPriceLabel").textContent = formatPrice(maxPrice);
        renderProducts();
    });

    document.getElementById("sortSelect").addEventListener("change", () => {
        displayedProducts = 6;
        renderProducts();
    });

    document.getElementById("clearFilters").addEventListener("click", clearFilters);

    document.getElementById("filterToggle").addEventListener("click", () => {
        document.getElementById("filterSidebar").classList.toggle("active");
        overlay.classList.toggle("active");
    });

    document.getElementById("loadMoreBtn").addEventListener("click", () => {
        displayedProducts += 3;
        renderProducts();
    });

    const viewToggle = document.getElementById("viewToggle");
    const gripIcon = viewToggle.querySelector(".fa-grip");
    const listIcon = viewToggle.querySelector(".fa-list");
    gripIcon.classList.add("active");

    viewToggle.addEventListener("click", () => {
        const isList = productGrid.classList.toggle("list-view");
        gripIcon.classList.toggle("active", !isList);
        listIcon.classList.toggle("active", isList);
    });
}

function clearFilters() {
    selectedCategories = [];
    selectedRating = null;
    maxPrice = 5000;
    onlyFavorites = false;

    document.getElementById("favoriteHeaderBtn").classList.remove("active");

    document.querySelectorAll(".category-filter").forEach(input => {
        input.checked = false;
    });

    document.querySelectorAll('input[name="rating"]').forEach(input => {
        input.checked = false;
    });

    document.getElementById("priceRange").value = 5000;
    document.getElementById("maxPriceLabel").textContent = "5.000 TL";
    searchInput.value = "";

    displayedProducts = 6;
    renderProducts();
    showToast("Filtreler temizlendi", "Tüm filtreler sıfırlandı.");
}

function updateCategoryCheckboxes() {
    document.querySelectorAll(".category-filter").forEach(input => {
        input.checked = selectedCategories.includes(input.value);
    });
}

function renderActiveFilters() {
    const container = document.getElementById("activeFilters");
    container.innerHTML = "";

    if (onlyFavorites) {
        const chip = document.createElement("div");
        chip.className = "filter-chip";
        chip.innerHTML = `Favorilerim <button><i class="fa-solid fa-xmark"></i></button>`;
        chip.querySelector("button").addEventListener("click", () => {
            onlyFavorites = false;
            document.getElementById("favoriteHeaderBtn").classList.remove("active");
            renderProducts();
        });
        container.appendChild(chip);
    }

    selectedCategories.forEach(category => {
        const chip = document.createElement("div");
        chip.className = "filter-chip";
        chip.innerHTML = `${category} <button><i class="fa-solid fa-xmark"></i></button>`;
        chip.querySelector("button").addEventListener("click", () => {
            selectedCategories = selectedCategories.filter(item => item !== category);
            updateCategoryCheckboxes();
            renderProducts();
        });
        container.appendChild(chip);
    });

    if (maxPrice < 5000) {
        const chip = document.createElement("div");
        chip.className = "filter-chip";
        chip.innerHTML = `Max ${formatPrice(maxPrice)} <button><i class="fa-solid fa-xmark"></i></button>`;
        chip.querySelector("button").addEventListener("click", () => {
            maxPrice = 5000;
            document.getElementById("priceRange").value = 5000;
            document.getElementById("maxPriceLabel").textContent = "5.000 TL";
            renderProducts();
        });
        container.appendChild(chip);
    }

    if (selectedRating) {
        const chip = document.createElement("div");
        chip.className = "filter-chip";
        chip.innerHTML = `${selectedRating}+ puan <button><i class="fa-solid fa-xmark"></i></button>`;
        chip.querySelector("button").addEventListener("click", () => {
            selectedRating = null;
            document.querySelectorAll('input[name="rating"]').forEach(input => {
                input.checked = false;
            });
            renderProducts();
        });
        container.appendChild(chip);
    }
}

/* =========================================
   SEARCH
========================================= */

function setupSearch() {
    searchInput.addEventListener("input", () => {
        displayedProducts = 6;
        renderSearchResults();
        renderProducts();
    });

    searchInput.addEventListener("focus", () => {
        if (searchInput.value.trim()) {
            renderSearchResults();
        }
    });

    document.addEventListener("click", event => {
        if (!event.target.closest(".header-search")) {
            searchResults.classList.remove("active");
        }
    });
}

function renderSearchResults() {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
        searchResults.classList.remove("active");
        searchResults.innerHTML = "";
        return;
    }

    const results = products
        .filter(product => product.title.toLowerCase().includes(query))
        .slice(0, 5);

    searchResults.innerHTML = "";

    if (results.length === 0) {
        searchResults.innerHTML = `
            <div style="padding: 18px; color: #697083; font-size: 11px;">
                Sonuç bulunamadı.
            </div>
        `;
    } else {
        results.forEach(product => {
            const item = document.createElement("button");
            item.className = "search-result-item";
            item.innerHTML = `
                <img src="${product.image}" alt="${product.title}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
                <div class="search-result-content">
                    <strong>${product.title}</strong>
                    <span>${formatPrice(product.price)}</span>
                </div>
            `;

            item.addEventListener("click", () => {
                openQuickView(product.id);
                searchResults.classList.remove("active");
            });

            searchResults.appendChild(item);
        });
    }

    searchResults.classList.add("active");
}

/* =========================================
   ACCOUNT (LOGIN / REGISTER / LOGOUT)
========================================= */

function updateAccountUI() {
    const greeting = document.getElementById("accountGreeting");
    const statusText = document.getElementById("accountStatusText");
    const authFormsView = document.getElementById("authFormsView");
    const profileView = document.getElementById("accountProfileView");

    if (currentUser) {
        greeting.textContent = "Hoş geldin,";
        statusText.textContent = currentUser.name;

        authFormsView.style.display = "none";
        profileView.style.display = "block";

        document.getElementById("profileNameDisplay").textContent = currentUser.name;
        document.getElementById("profileEmailDisplay").textContent = currentUser.email;
        document.getElementById("profileFavCount").textContent = favorites.length;
        document.getElementById("profileCartCount").textContent = getCartTotals().totalQuantity;
    } else {
        greeting.textContent = "Hesabım";
        statusText.textContent = "Giriş Yap";

        authFormsView.style.display = "block";
        profileView.style.display = "none";
    }
}

function setupAccount() {
    document.getElementById("accountBtn").addEventListener("click", () => {
        updateAccountUI();
        accountModal.classList.add("active");
    });

    document.getElementById("closeAccount").addEventListener("click", () => {
        closeModal(accountModal);
    });

    accountModal.addEventListener("click", event => {
        if (event.target === accountModal) closeModal(accountModal);
    });

    // Sekme değiştirme (Giriş Yap / Kayıt Ol)
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const authTabs = document.querySelectorAll(".auth-tab");

    authTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            authTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");

            const isLogin = tab.dataset.authTab === "login";
            loginForm.style.display = isLogin ? "block" : "none";
            registerForm.style.display = isLogin ? "none" : "block";
            document.getElementById("authTitle").textContent = isLogin
                ? "Hesabına giriş yap"
                : "Yeni hesap oluştur";
        });
    });

    // Giriş Formu
    loginForm.addEventListener("submit", event => {
        event.preventDefault();
        const email = document.getElementById("loginEmail").value.trim();
        if (!email) return;

        const savedUsers = JSON.parse(localStorage.getItem("nexusUsersDB")) || [];
        const matchedUser = savedUsers.find(u => u.email === email);

        const displayName = matchedUser
            ? matchedUser.name
            : email.split("@")[0].replace(/[._]/g, " ");

        currentUser = { name: displayName, email };
        saveUser();
        updateAccountUI();
        loginForm.reset();
        closeModal(accountModal);

        showToast("Giriş Başarılı", `Tekrar hoş geldin, ${currentUser.name}!`);
    });

    // Kayıt Formu
    registerForm.addEventListener("submit", event => {
        event.preventDefault();
        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim();
        const password = document.getElementById("registerPassword").value;

        if (!name || !email || !password) return;

        const savedUsers = JSON.parse(localStorage.getItem("nexusUsersDB")) || [];
        savedUsers.push({ name, email, password });
        localStorage.setItem("nexusUsersDB", JSON.stringify(savedUsers));

        currentUser = { name, email };
        saveUser();
        updateAccountUI();
        registerForm.reset();
        closeModal(accountModal);

        showToast("Hesap Oluşturuldu", `Aramıza hoş geldin, ${name}!`);
    });

    // Google ile hızlı giriş
    document.getElementById("googleLoginBtn").addEventListener("click", () => {
        currentUser = { name: "Nexus Gamer", email: "gamer@nexus.gg" };
        saveUser();
        updateAccountUI();
        closeModal(accountModal);
        showToast("Google Girişi", "Google hesabınla oturum açıldı.");
    });

    // Çıkış Yap
    document.getElementById("logoutBtn").addEventListener("click", () => {
        currentUser = null;
        saveUser();
        updateAccountUI();
        closeModal(accountModal);
        showToast("Çıkış Yapıldı", "Hesabından güvenli çıkış yaptın.");
    });
}

/* =========================================
   NEWSLETTER
========================================= */

function setupNewsletter() {
    document.getElementById("newsletterForm").addEventListener("submit", event => {
        event.preventDefault();
        const emailInput = document.getElementById("newsletterEmail");
        if (!emailInput.value.trim()) return;

        emailInput.value = "";
        showToast("Nexus Club", "E-posta adresin başarıyla kaydedildi.");
    });
}

/* =========================================
   HEADER / SCROLL / KEYBOARD
========================================= */

function setupHeader() {
    const header = document.getElementById("mainHeader");

    window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 20);
    });

    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
        document.getElementById("navigation").classList.toggle("mobile-open");
    });

    document.addEventListener("keydown", event => {
        if (event.ctrlKey && event.key.toLowerCase() === "k") {
            event.preventDefault();
            searchInput.focus();
        }

        if (event.key === "Escape") {
            closeAllDrawers();
            closeModal(quickViewModal);
            closeModal(accountModal);
            closeModal(checkoutModal);
        }
    });
}

/* =========================================
   CAMPAIGN BUTTON & COUNTDOWN
========================================= */

document.getElementById("campaignBtn").addEventListener("click", () => {
    selectSingleCategory("RGB");
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
    showToast("RGB fırsatları", "RGB ürünleri listeleniyor.");
});

function startCountdown() {
    const savedEnd = localStorage.getItem("nexusCampaignEnd");
    let endDate;

    if (savedEnd && Number(savedEnd) > Date.now()) {
        endDate = new Date(Number(savedEnd));
    } else {
        endDate = new Date();
        endDate.setDate(endDate.getDate() + 2);
        endDate.setHours(endDate.getHours() + 14);
        localStorage.setItem("nexusCampaignEnd", endDate.getTime());
    }

    function updateCountdown() {
        const now = new Date();
        const difference = endDate.getTime() - now.getTime();

        if (difference <= 0) {
            ["days", "hours", "minutes", "seconds"].forEach(id => {
                document.getElementById(id).textContent = "00";
            });
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        document.getElementById("days").textContent = String(days).padStart(2, "0");
        document.getElementById("hours").textContent = String(hours).padStart(2, "0");
        document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
        document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

/* =========================================
   TOAST
========================================= */

function showToast(title, message) {
    const toast = document.createElement("div");
    toast.className = "toast";

    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fa-solid fa-check"></i>
        </div>
        <div>
            <strong>${title}</strong>
            <span>${message}</span>
        </div>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(10px)";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}