
/* =========================================
   CRAVE CORNER - COMPLETE JAVASCRIPT
   ========================================= */

// LOCAL STORAGE KEYS
const CART_KEY = "craveCornerCart";
const ORDER_KEY = "craveCornerOrders";
const INVENTORY_KEY = "craveCornerInventory";

const SERVICE_FEE_RATE = 0.05;

// =========================================
// 1. GENERAL FUNCTIONS
// =========================================

// Get saved data
function getStorage(key, defaultValue = []) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
        console.error("Storage error:", error);
        return defaultValue;
    }
}

// Save data
function saveStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Format Philippine peso
function formatPrice(price) {
    return "₱" + Number(price).toFixed(2);
}

// Get all menu products from existing HTML
function getProducts() {
    return Array.from(document.querySelectorAll(".product-card"))
        .map(card => {
            const name = card.querySelector("h3")?.textContent.trim();
            const priceText = card.querySelector(".product-price")?.textContent || "";
            const image = card.querySelector("img")?.getAttribute("src") || "";
            const description = card.querySelector("p")?.textContent.trim() || "";
            const category = card.dataset.category || "";

            return {
                name,
                price: Number(priceText.replace(/[₱,]/g, "")),
                image,
                description,
                category: normalizeCategory(category),
                available: !card.classList.contains("sold-out") &&
                    !card.querySelector("button[disabled]"),
                card
            };
        })
        .filter(product => product.name && Number.isFinite(product.price));
}

// Standardize category names
function normalizeCategory(category) {
    const value = category.trim().toLowerCase();

    const categories = {
        "food": "Food",
        "drink": "Drinks",
        "drinks": "Drinks",
        "dessert": "Desserts",
        "desserts": "Desserts",
        "combo meals": "Combo Meals",
        "specialty": "Specialty"
    };

    return categories[value] || category;
}

// =========================================
// 2. NAVIGATION
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    // Current year
    document.querySelectorAll(".current-year").forEach(element => {
        element.textContent = new Date().getFullYear();
    });

    // Mobile navigation
    const navToggle = document.querySelector(".nav-toggle");
    const mainNav = document.querySelector(".main-nav");

    if (navToggle && mainNav) {
        navToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("nav-open");
            navToggle.setAttribute("aria-expanded", isOpen);
        });
    }

    // Initialize website features
    updateCartCount();
    initializeMenu();
    initializeFeaturedMeals();
    initializeAdmin();
    initializeOrderPage();

});

// =========================================
// 3. MENU DISPLAY AND CATEGORY FILTERS
// =========================================

function initializeMenu() {

    const cards = document.querySelectorAll(".product-card");
    const searchInput = document.getElementById("menuSearch");
    const categoryButtons = document.querySelectorAll(".filter-btn");

    if (!cards.length) return;

    function filterProducts() {

        const searchValue = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        const activeButton = document.querySelector(".filter-btn.active");

        const selectedCategory = activeButton
            ? normalizeCategory(activeButton.dataset.category)
            : "All";

        cards.forEach(card => {

            const name = card.querySelector("h3")?.textContent.toLowerCase() || "";
            const description = card.querySelector("p")?.textContent.toLowerCase() || "";
            const category = normalizeCategory(card.dataset.category || "");

            const matchesSearch =
                name.includes(searchValue) ||
                description.includes(searchValue);

            const matchesCategory =
                selectedCategory === "All" ||
                category === selectedCategory;

            card.style.display =
                matchesSearch && matchesCategory ? "" : "none";
        });

        // Hide empty category sections
        document.querySelectorAll(".menu-section").forEach(section => {

            const visibleCards = Array.from(
                section.querySelectorAll(".product-card")
            ).filter(card => card.style.display !== "none");

            section.style.display =
                visibleCards.length > 0 ? "" : "none";
        });

        // Hide food heading when no food cards are visible
        const foodHeading = document.querySelector("#menuContainer")
            ?.previousElementSibling;

        if (foodHeading && foodHeading.tagName === "H2") {
            const visibleFood = Array.from(
                document.querySelectorAll(
                    '#menuContainer .product-card'
                )
            ).some(card => card.style.display !== "none");

            foodHeading.style.display = visibleFood ? "" : "none";
        }
    }

    // Search
    if (searchInput) {
        searchInput.addEventListener("input", filterProducts);
    }

    // Category buttons
    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            categoryButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            filterProducts();
        });
    });

    // Add data-category support for all cards
    cards.forEach(card => {
        card.dataset.category = normalizeCategory(
            card.dataset.category || ""
        );
    });

    filterProducts();
}

// =========================================
// 4. FEATURED MEALS ON HOME PAGE
// =========================================

function initializeFeaturedMeals() {

    const featuredContainer =
        document.getElementById("featuredMeals");

    if (!featuredContainer) return;

    const featuredProducts = [
        {
            name: "Adobo",
            price: 109,
            image: "received_1853444532642018.jpeg",
            description: "Five sliced pieces of chicken.",
            category: "Food"
        },
        {
            name: "Pineapple Juice",
            price: 20,
            image: "Messenger_creation_980597858238331.jpeg",
            description: "A sweet pineapple drink.",
            category: "Drinks"
        },
        {
            name: "Adobo Combo",
            price: 99,
            image: "1797247666170.jpg",
            description: "Rice, adobo, lumpia, and drinks.",
            category: "Combo Meals"
        }
    ];

    featuredContainer.innerHTML = featuredProducts.map(product => `
        <article class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <span class="product-price">
                    ${formatPrice(product.price)}
                </span>

                <button class="btn btn-primary"
                    onclick="addToCart('${product.name}', ${product.price})">
                    Add to Cart
                </button>

            </div>
        </article>
    `).join("");
}

// =========================================
// 5. ADD TO CART
// =========================================

function addToCart(name, price) {

    const cart = getStorage(CART_KEY, []);

    const product = getProducts().find(item =>
        item.name.toLowerCase().replace(/\s/g, "") ===
        name.toLowerCase().replace(/\s/g, "")
    );

    if (product && !product.available) {
        alert("Sorry! This product is sold out.");
        return;
    }

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: Number(price),
            quantity: 1,
            image: product?.image || ""
        });
    }

    saveStorage(CART_KEY, cart);

    updateCartCount();

    alert(name + " has been added to your cart!");
}

// Make addToCart accessible to HTML onclick
window.addToCart = addToCart;

// =========================================
// 6. UPDATE CART COUNTER
// =========================================

function updateCartCount() {

    const cart = getStorage(CART_KEY, []);

    const totalItems = cart.reduce(
        (total, item) => total + Number(item.quantity),
        0
    );

    document.querySelectorAll(".cart-count").forEach(counter => {
        counter.textContent = totalItems;
    });
}

// =========================================
// 7. ORDER PAGE
// =========================================

function initializeOrderPage() {

    const cartContainer = document.getElementById("cartItems");

    if (!cartContainer) return;

    displayCart();
    displayOrderHistory();

    const checkoutForm = document.getElementById("checkoutForm");

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", placeOrder);
    }
}

// Display cart items
function displayCart() {

    const cartContainer = document.getElementById("cartItems");

    if (!cartContainer) return;

    const cart = getStorage(CART_KEY, []);

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty!</h3>
                <p>Add your favorite meals from our menu.</p>
                <a href="menu.html" class="btn btn-primary">
                    Browse Menu
                </a>
            </div>
        `;

        updateOrderSummary();
        return;
    }

    cartContainer.innerHTML = cart.map((item, index) => `

        <div class="cart-item">

            ${item.image ? `
                <img src="${item.image}" alt="${item.name}">
            ` : ""}

            <div class="cart-item-info">

                <h3>${item.name}</h3>

                <p>${formatPrice(item.price)} each</p>

                <strong>
                    ${formatPrice(item.price * item.quantity)}
                </strong>

            </div>

            <div class="quantity-control">

                <button onclick="changeQuantity(${index}, -1)">
                    -
                </button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${index}, 1)">
                    +
                </button>

            </div>

            <button class="remove-btn"
                onclick="removeFromCart(${index})">
                Remove
            </button>

        </div>

    `).join("");

    updateOrderSummary();
}

// Change quantity
function changeQuantity(index, amount) {

    const cart = getStorage(CART_KEY, []);

    if (!cart[index]) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveStorage(CART_KEY, cart);

    displayCart();
    updateCartCount();
}

// Remove item
function removeFromCart(index) {

    const cart = getStorage(CART_KEY, []);

    cart.splice(index, 1);

    saveStorage(CART_KEY, cart);

    displayCart();
    updateCartCount();
}

window.changeQuantity = changeQuantity;
window.removeFromCart = removeFromCart;

// =========================================
// 8. ORDER SUMMARY
// =========================================

function updateOrderSummary() {

    const cart = getStorage(CART_KEY, []);

    const subtotal = cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );

    const serviceFee = subtotal * SERVICE_FEE_RATE;

    const grandTotal = subtotal + serviceFee;

    const subtotalElement = document.getElementById("subtotal");
    const serviceFeeElement = document.getElementById("serviceFee");
    const totalElement = document.getElementById("grandTotal");

    if (subtotalElement) {
        subtotalElement.textContent = formatPrice(subtotal);
    }

    if (serviceFeeElement) {
        serviceFeeElement.textContent = formatPrice(serviceFee);
    }

    if (totalElement) {
        totalElement.textContent = formatPrice(grandTotal);
    }
}

// =========================================
// 9. PLACE ORDER
// =========================================

function placeOrder(event) {

    event.preventDefault();

    const cart = getStorage(CART_KEY, []);

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerPhone =
        document.getElementById("customerPhone").value.trim();

    if (!customerName || !customerPhone) {
        alert("Please complete your customer information.");
        return;
    }

    const subtotal = cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );

    const serviceFee = subtotal * SERVICE_FEE_RATE;

    const order = {

        orderNumber: "CC-" + Date.now(),

        customerName: customerName,

        customerPhone: customerPhone,

        address: document.getElementById("address")?.value || "",

        orderType: document.getElementById("orderType").value,

        notes: document.getElementById("orderNotes").value,

        paymentMethod:
            document.getElementById("paymentMethod").value,

        items: cart,

        subtotal: subtotal,

        serviceFee: serviceFee,

        total: subtotal + serviceFee,

        date: new Date().toLocaleString()

    };

    const orders = getStorage(ORDER_KEY, []);

    orders.unshift(order);

    saveStorage(ORDER_KEY, orders);

    // Clear cart
    saveStorage(CART_KEY, []);

    alert(
        "Thank you, " + customerName +
        "! Your order has been placed successfully.\n\n" +
        "Order Number: " + order.orderNumber +
        "\nTotal: " + formatPrice(order.total)
    );

    document.getElementById("checkoutForm").reset();

    displayCart();
    displayOrderHistory();
    updateCartCount();
}

// =========================================
// 10. ORDER HISTORY
// =========================================

function displayOrderHistory() {

    const historyContainer =
        document.getElementById("orderHistory");

    if (!historyContainer) return;

    const orders = getStorage(ORDER_KEY, []);

    if (orders.length === 0) {

        historyContainer.innerHTML =
            "<p>You have no previous orders yet.</p>";

        return;
    }

    historyContainer.innerHTML = orders.map(order => `

        <div class="history-item">

            <h3>Order ${order.orderNumber}</h3>

            <p><strong>Customer:</strong> ${order.customerName}</p>

            <p><strong>Date:</strong> ${order.date}</p>

            <p><strong>Order Type:</strong> ${order.orderType}</p>

            <p><strong>Payment:</strong> ${order.paymentMethod}</p>

            <p><strong>Items:</strong></p>

            <ul>
                ${order.items.map(item => `
                    <li>
                        ${item.name} × ${item.quantity}
                    </li>
                `).join("")}
            </ul>

            <strong>Total: ${formatPrice(order.total)}</strong>

        </div>

    `).join("");
}

// =========================================
// 11. INVENTORY MANAGER
// =========================================

function initializeAdmin() {

    const toggleAdmin = document.getElementById("toggleAdmin");
    const adminContent = document.getElementById("adminContent");
    const productForm = document.getElementById("productForm");

    if (!toggleAdmin || !adminContent || !productForm) return;

    // Open and close manager
    toggleAdmin.addEventListener("click", () => {

        adminContent.classList.toggle("hidden");

        toggleAdmin.textContent =
            adminContent.classList.contains("hidden")
                ? "Open Manager"
                : "Close Manager";

        displayInventory();
    });

    // Add or update product
    productForm.addEventListener("submit", saveProduct);

    // Clear form
    productForm.addEventListener("reset", () => {
        setTimeout(() => {
            document.getElementById("productId").value = "";
            document.getElementById("saveProductBtn").textContent =
                "Add Food Item";
        }, 0);
    });

    displayInventory();
}

// Add or update inventory product
function saveProduct(event) {

    event.preventDefault();

    const id = document.getElementById("productId").value;

    const name = document.getElementById("productName").value.trim();

    const category = document.getElementById("productCategory").value;

    const price = Number(document.getElementById("productPrice").value);

    const image = document.getElementById("productImage").value.trim();

    const description =
        document.getElementById("productDescription").value.trim();

    const available =
        document.getElementById("productAvailable").checked;

    if (!name || price <= 0) {
        alert("Please enter a valid product name and price.");
        return;
    }

    const inventory = getStorage(INVENTORY_KEY, []);

    const product = {
        id: id || Date.now().toString(),
        name,
        category,
        price,
        image,
        description,
        available
    };

    if (id) {

        const index = inventory.findIndex(item => item.id === id);

        if (index !== -1) {
            inventory[index] = product;
        }

    } else {

        inventory.push(product);
    }

    saveStorage(INVENTORY_KEY, inventory);

    // Reset form
    document.getElementById("productForm").reset();
    document.getElementById("productId").value = "";

    document.getElementById("saveProductBtn").textContent =
        "Add Food Item";

    displayInventory();
    displayAddedProducts();

    alert("Product saved successfully!");
}

// Display inventory table
function displayInventory() {

    const inventoryRows = document.getElementById("inventoryRows");

    if (!inventoryRows) return;

    const existingProducts = getProducts();

    const addedProducts = getStorage(INVENTORY_KEY, []);

    const rows = [
        ...existingProducts.map(product => ({
            ...product,
            id: null,
            source: "HTML"
        })),
        ...addedProducts.map(product => ({
            ...product,
            source: "Storage"
        }))
    ];

    inventoryRows.innerHTML = rows.map(product => `

        <tr>

            <td>${product.name}</td>

            <td>${product.category}</td>

            <td>${formatPrice(product.price)}</td>

            <td>
                ${product.available ? "Available" : "Sold Out"}
            </td>

            <td>
                ${product.id ? `
                    <button type="button"
                        onclick="editProduct('${product.id}')">
                        Edit
                    </button>

                    <button type="button"
                        onclick="deleteProduct('${product.id}')">
                        Delete
                    </button>
                ` : "Existing HTML item"}
            </td>

        </tr>

    `).join("");
}

// Edit added product
function editProduct(id) {

    const inventory = getStorage(INVENTORY_KEY, []);

    const product = inventory.find(item => item.id === id);

    if (!product) return;

    document.getElementById("productId").value = product.id;
    document.getElementById("productName").value = product.name;
    document.getElementById("productCategory").value = product.category;
    document.getElementById("productPrice").value = product.price;
    document.getElementById("productImage").value = product.image;
    document.getElementById("productDescription").value =
        product.description;

    document.getElementById("productAvailable").checked =
        product.available;

    document.getElementById("saveProductBtn").textContent =
        "Update Product";

    document.getElementById("adminContent").scrollIntoView({
        behavior: "smooth"
    });
}

// Delete added product
function deleteProduct(id) {

    if (!confirm("Are you sure you want to delete this product?")) {
        return;
    }

    let inventory = getStorage(INVENTORY_KEY, []);

    inventory = inventory.filter(item => item.id !== id);

    saveStorage(INVENTORY_KEY, inventory);

    displayInventory();
    displayAddedProducts();

    alert("Product deleted successfully!");
}

window.editProduct = editProduct;
window.deleteProduct = deleteProduct;

// =========================================
// 12. DISPLAY NEW INVENTORY PRODUCTS
// =========================================

function displayAddedProducts() {

    const inventory = getStorage(INVENTORY_KEY, []);

    const categoryGrids = {
        "Food": document.getElementById("menuContainer"),
        "Drinks": getCategoryGrid("Drinks"),
        "Desserts": getCategoryGrid("Desserts"),
        "Combo Meals": getCategoryGrid("Combo Meals"),
        "Specialty": getCategoryGrid("Specialty")
    };

    inventory.forEach(product => {

        const grid = categoryGrids[normalizeCategory(product.category)];

        if (!grid) return;

        let card = grid.querySelector(
            `[data-inventory-id="${product.id}"]`
        );

        if (!card) {
            card = document.createElement("div");
            card.className = "product-card";
            card.dataset.inventoryId = product.id;
            grid.appendChild(card);
        }

        card.dataset.category = normalizeCategory(product.category);

        card.classList.toggle("sold-out", !product.available);
        card.classList.toggle("out-of-stock", !product.available);

        card.innerHTML = `

            ${!product.available ? `
                <span class="sold-out-label">SOLD OUT</span>
            ` : ""}

            <img src="${product.image || "crave-corner-logo.png"}"
                alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <span class="product-price">
                    ${formatPrice(product.price)}
                </span>

                <button class="btn btn-primary"
                    ${!product.available ? "disabled" : ""}
                    onclick="addToCart('${product.name.replace(/'/g, "\\'")}', ${product.price})">

                    ${product.available ? "Add to Cart" : "Sold Out"}

                </button>

            </div>
        `;
    });
}

// Find a category's product grid
function getCategoryGrid(category) {

    const sections = document.querySelectorAll(".menu-section");

    for (const section of sections) {

        const heading = section.querySelector("h2");

        if (
            heading &&
            normalizeCategory(heading.textContent) ===
            normalizeCategory(category)
        ) {
            return section.querySelector(".product-grid");
        }
    }

    return null;
}

// Load saved inventory products on menu page
document.addEventListener("DOMContentLoaded", () => {
    displayAddedProducts();
});
