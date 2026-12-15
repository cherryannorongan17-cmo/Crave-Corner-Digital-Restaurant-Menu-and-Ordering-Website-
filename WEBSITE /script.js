
/* =====================================================
   CRAVE CORNER
   COMPLETE JAVASCRIPT
   Local Storage + CRUD + Shopping Cart + Checkout
===================================================== */


/* =====================================================
   1. LOCAL STORAGE SETTINGS
===================================================== */

const PRODUCT_KEY = "craveCornerProducts";
const CART_KEY = "craveCornerCart";
const ORDER_KEY = "craveCornerOrders";


/* =====================================================
   2. DEFAULT MENU PRODUCTS
===================================================== */

const defaultProducts = [

    // FOOD
    {
        id: "rice",
        name: "Rice",
        category: "Food",
        price: 25,
        description: "Plain rice.",
        image: "1797247579902.jpg",
        available: true
    },
    {
        id: "adobo",
        name: "Adobo",
        category: "Food",
        price: 109,
        description: "Five sliced pieces of chicken in one order.",
        image: "IMG_213c66b1-8b73-4ed0-8845-01f651ed594f.jpg",
        available: true
    },
    {
        id: "sinigang",
        name: "Sinigang",
        category: "Food",
        price: 85,
        description: "A delicious dish with a sour taste.",
        image: "received_1903671021077744.jpeg",
        available: true
    },
    {
        id: "fried-chicken",
        name: "Fried Chicken",
        category: "Food",
        price: 100,
        description: "Crispy fried chicken with four pieces.",
        image: "1797249004669.jpg",
        available: true
    },
    {
        id: "spaghetti",
        name: "Spaghetti",
        category: "Food",
        price: 40,
        description: "A saucy and delicious spaghetti.",
        image: "Messenger_creation_903020709540240.jpeg",
        available: true
    },
    {
        id: "pork-sisig",
        name: "Pork Sisig",
        category: "Food",
        price: 80,
        description: "Spicy pork sisig that suits your taste.",
        image: "1797247677783.jpg",
        available: true
    },

    // DRINKS
    {
        id: "pineapple-juice",
        name: "Pineapple Juice",
        category: "Drinks",
        price: 20,
        description: "Refreshing pineapple juice.",
        image: "Messenger_creation_980597858238331.jpeg",
        available: true
    },
    {
        id: "nestea",
        name: "Nestea",
        category: "Drinks",
        price: 20,
        description: "Refreshing lemon-flavored Nestea.",
        image: "Messenger_creation_2442484799618595.jpeg",
        available: true
    },
    {
        id: "coke",
        name: "Coke",
        category: "Drinks",
        price: 30,
        description: "An all-time favorite drink.",
        image: "Messenger_creation_4731559367172055.jpeg",
        available: true
    },

    // DESSERTS
    {
        id: "fries",
        name: "Fries",
        category: "Desserts",
        price: 30,
        description: "Crunchy and delicious fries.",
        image: "Messenger_creation_1040727508289931.jpeg",
        available: true
    },
    {
        id: "halo-halo",
        name: "Halo-halo",
        category: "Desserts",
        price: 49,
        description: "A refreshing Filipino dessert.",
        image: "Messenger_creation_2061691164543736.jpeg",
        available: true
    },
    {
        id: "choco-delight",
        name: "Choco Delight",
        category: "Desserts",
        price: 69,
        description: "Chocolate cake with ice cream toppings.",
        image: "Messenger_creation_1093795647009005.jpeg",
        available: true
    },
    {
        id: "leche-plan",
        name: "Leche Plan",
        category: "Desserts",
        price: 39,
        description: "A soft and delicious leche flan.",
        image: "Messenger_creation_1978857273089551.jpeg",
        available: true
    },

    // COMBO MEALS
    {
        id: "adobo-combo",
        name: "Adobo Combo",
        category: "Combo Meals",
        price: 89,
        description: "Rice, adobo, lumpia, and drinks.",
        image: "1797247666170.jpg",
        available: true
    },
    {
        id: "fried-chicken-combo",
        name: "Fried Chicken Combo",
        category: "Combo Meals",
        price: 69,
        description: "Rice and fried chicken with drinks.",
        image: "1797247602844.jpg",
        available: false
    },
    {
        id: "sisig-combo",
        name: "Sisig Combo",
        category: "Combo Meals",
        price: 79,
        description: "Rice, pork sisig, egg, and drinks.",
        image: "1797247602844.jpg",
        available: true
    },

    // SPECIALTY
    {
        id: "lechon-kawali",
        name: "Lechon Kawali",
        category: "Specialty",
        price: 199,
        description: "Our delicious restaurant specialty.",
        image: "received_1530580145589176.jpeg",
        available: true
    },
    {
        id: "special-pork-sisig",
        name: "Pork Sisig",
        category: "Specialty",
        price: 99,
        description: "Delicious pork sisig served with rice.",
        image: "1797247677783.jpg",
        available: true
    }

];


/* =====================================================
   3. LOCAL STORAGE FUNCTIONS
===================================================== */

function getStorage(key, defaultValue) {

    try {

        const data = localStorage.getItem(key);

        return data ? JSON.parse(data) : defaultValue;

    } catch (error) {

        console.error("Storage error:", error);

        return defaultValue;
    }
}


function saveStorage(key, data) {

    localStorage.setItem(key, JSON.stringify(data));

}


/* Initialize products */

let products = getStorage(PRODUCT_KEY, null);

if (!Array.isArray(products)) {

    products = defaultProducts;

    saveStorage(PRODUCT_KEY, products);

}

let cart = getStorage(CART_KEY, []);

let orders = getStorage(ORDER_KEY, []);


/* =====================================================
   4. HELPER FUNCTIONS
===================================================== */

function formatPrice(price) {

    return "₱" + Number(price).toFixed(2);

}


function createId() {

    return "product-" + Date.now() + "-" +
        Math.random().toString(36).slice(2, 7);

}


function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, function(char) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];

    });

}


/* =====================================================
   5. MOBILE NAVIGATION
===================================================== */

const navToggle = document.querySelector(".nav-toggle");

const mainNav = document.querySelector(".main-nav");


if (navToggle && mainNav) {

    navToggle.addEventListener("click", function() {

        mainNav.classList.toggle("show");

        const isOpen = mainNav.classList.contains("show");

        navToggle.setAttribute("aria-expanded", isOpen);

    });

}


/* =====================================================
   6. UPDATE CART COUNT
===================================================== */

function updateCartCount() {

    const cartCounts = document.querySelectorAll(".cart-count");

    const totalItems = cart.reduce(function(total, item) {

        return total + Number(item.quantity);

    }, 0);

    cartCounts.forEach(function(element) {

        element.textContent = totalItems;

    });

}


/* =====================================================
   7. ADD TO CART
===================================================== */

function addToCart(name, price) {

    const product = products.find(function(item) {

        return item.name.toLowerCase() ===
            String(name).toLowerCase() &&
            Number(item.price) === Number(price);

    });

    if (!product) {

        alert("Product not found!");

        return;

    }

    if (!product.available) {

        alert("Sorry! This item is sold out.");

        return;

    }

    const existingItem = cart.find(function(item) {

        return item.id === product.id;

    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            id: product.id,
            name: product.name,
            price: Number(product.price),
            quantity: 1

        });

    }

    saveStorage(CART_KEY, cart);

    updateCartCount();

    alert(product.name + " added to your cart!");

}


/* =====================================================
   8. DISPLAY MENU PRODUCTS
===================================================== */

const menuContainer = document.getElementById("menuContainer");


function renderMenu(searchText = "", selectedCategory = "All") {

    if (!menuContainer) return;

    menuContainer.innerHTML = "";

    const filteredProducts = products.filter(function(product) {

        const matchesSearch =
            product.name.toLowerCase().includes(searchText.toLowerCase()) ||
            product.description.toLowerCase().includes(searchText.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });


    if (filteredProducts.length === 0) {

        menuContainer.innerHTML = `
            <p class="empty-message">
                No food items found.
            </p>
        `;

        return;

    }


    const categories = [
        "Food",
        "Drinks",
        "Desserts",
        "Combo Meals",
        "Specialty"
    ];


    categories.forEach(function(category) {

        if (selectedCategory !== "All" &&
            selectedCategory !== category) return;


        const categoryProducts = filteredProducts.filter(function(product) {

            return product.category === category;

        });


        if (categoryProducts.length === 0) return;


        const heading = document.createElement("h2");

        heading.textContent = category;

        menuContainer.appendChild(heading);


        categoryProducts.forEach(function(product) {

            const card = document.createElement("div");

            card.className = "product-card";

            if (!product.available) {

                card.classList.add("is-sold-out");

            }


            card.innerHTML = `

                <img src="${escapeHTML(product.image || "crave-corner-logo.png")}"
                     alt="${escapeHTML(product.name)}">

                <div class="product-info">

                    <div class="product-heading">

                        <h3>${escapeHTML(product.name)}</h3>

                        <span class="product-price">
                            ${formatPrice(product.price)}
                        </span>

                    </div>

                    <p>${escapeHTML(product.description)}</p>

                    ${
                        product.available
                        ?
                        `<button class="btn btn-primary add-product-btn">
                            Add to Cart
                         </button>`
                        :
                        `<span class="sold-out-label">Sold Out</span>`
                    }

                </div>

            `;


            const addButton = card.querySelector(".add-product-btn");

            if (addButton) {

                addButton.addEventListener("click", function() {

                    addToCart(product.name, product.price);

                });

            }


            menuContainer.appendChild(card);

        });

    });

}


/* =====================================================
   9. SEARCH MENU
===================================================== */

const searchInput = document.getElementById("menuSearch");

let selectedCategory = "All";


if (searchInput) {

    searchInput.addEventListener("input", function() {

        renderMenu(this.value, selectedCategory);

    });

}


/* =====================================================
   10. CATEGORY FILTERS
===================================================== */

const categoryFilters = document.getElementById("categoryFilters");


if (categoryFilters) {

    categoryFilters.addEventListener("click", function(event) {

        const button = event.target.closest(".filter-btn");

        if (!button) return;

        selectedCategory = button.dataset.category;

        document.querySelectorAll(".filter-btn").forEach(function(btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        renderMenu(
            searchInput ? searchInput.value : "",
            selectedCategory
        );

    });

}


/* =====================================================
   11. FEATURED MEALS - HOME PAGE
===================================================== */

const featuredMeals = document.getElementById("featuredMeals");


function renderFeaturedMeals() {

    if (!featuredMeals) return;

    featuredMeals.innerHTML = "";

    const featured = products
        .filter(function(product) {

            return product.available;

        })
        .slice(0, 4);


    featured.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <img src="${escapeHTML(product.image || "crave-corner-logo.png")}"
                 alt="${escapeHTML(product.name)}">

            <div class="product-info">

                <div class="product-heading">

                    <h3>${escapeHTML(product.name)}</h3>

                    <span class="product-price">
                        ${formatPrice(product.price)}
                    </span>

                </div>

                <p>${escapeHTML(product.description)}</p>

                <button class="btn btn-primary">
                    Add to Cart
                </button>

            </div>

        `;


        card.querySelector("button").addEventListener("click", function() {

            addToCart(product.name, product.price);

        });


        featuredMeals.appendChild(card);

    });

}


/* =====================================================
   12. CRUD FUNCTIONALITY
   CREATE - READ - UPDATE - DELETE
===================================================== */


/* CREATE AND UPDATE PRODUCT */

const productForm = document.getElementById("productForm");


if (productForm) {

    productForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const productId = document.getElementById("productId").value;

        const name = document.getElementById("productName").value.trim();

        const category = document.getElementById("productCategory").value;

        const price = Number(document.getElementById("productPrice").value);

        const image = document.getElementById("productImage").value.trim();

        const description =
            document.getElementById("productDescription").value.trim();

        const available =
            document.getElementById("productAvailable").checked;


        if (!name || !Number.isFinite(price) || price <= 0) {

            alert("Please enter a valid product name and price.");

            return;

        }


        if (productId) {

            // UPDATE PRODUCT

            const index = products.findIndex(function(item) {

                return item.id === productId;

            });


            if (index !== -1) {

                const oldProduct = products[index];

                products[index] = {

                    ...oldProduct,

                    name: name,
                    category: category,
                    price: price,
                    image: image,
                    description: description,
                    available: available

                };


                // Update cart details if product was edited

                cart.forEach(function(item) {

                    if (item.id === productId) {

                        item.name = name;

                        item.price = price;

                    }

                });


                saveStorage(CART_KEY, cart);

                alert("Product successfully updated!");

            }

        } else {

            // CREATE PRODUCT

            const newProduct = {

                id: createId(),
                name: name,
                category: category,
                price: price,
                image: image,
                description: description,
                available: available

            };


            products.push(newProduct);

            alert("New product successfully added!");

        }


        saveStorage(PRODUCT_KEY, products);

        productForm.reset();

        document.getElementById("productId").value = "";

        document.getElementById("saveProductBtn").textContent =
            "Add Food Item";


        refreshWebsite();

    });

}


/* READ PRODUCTS - INVENTORY TABLE */

function renderInventory() {

    const inventoryRows = document.getElementById("inventoryRows");

    if (!inventoryRows) return;

    inventoryRows.innerHTML = "";


    products.forEach(function(product) {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${escapeHTML(product.name)}</td>

            <td>${escapeHTML(product.category)}</td>

            <td>${formatPrice(product.price)}</td>

            <td>
                <span class="${product.available ? "available" : "sold-out-label"}">
                    ${product.available ? "Available" : "Sold Out"}
                </span>
            </td>

            <td>

                <button class="btn btn-light edit-product">
                    Edit
                </button>

                <button class="btn btn-primary delete-product">
                    Delete
                </button>

            </td>

        `;


        // EDIT BUTTON

        row.querySelector(".edit-product").addEventListener("click", function() {

            editProduct(product.id);

        });


        // DELETE BUTTON

        row.querySelector(".delete-product").addEventListener("click", function() {

            deleteProduct(product.id);

        });


        inventoryRows.appendChild(row);

    });

}


/* EDIT PRODUCT */

function editProduct(id) {

    const product = products.find(function(item) {

        return item.id === id;

    });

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


    document.getElementById("productForm").scrollIntoView({

        behavior: "smooth"

    });

}


/* DELETE PRODUCT */

function deleteProduct(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;


    products = products.filter(function(product) {

        return product.id !== id;

    });


    // Remove deleted product from cart

    cart = cart.filter(function(item) {

        return item.id !== id;

    });


    saveStorage(PRODUCT_KEY, products);

    saveStorage(CART_KEY, cart);


    alert("Product deleted successfully!");


    refreshWebsite();

}


/* =====================================================
   13. TOGGLE ADMIN PANEL
===================================================== */

const toggleAdmin = document.getElementById("toggleAdmin");

const adminContent = document.getElementById("adminContent");


if (toggleAdmin && adminContent) {

    toggleAdmin.addEventListener("click", function() {

        adminContent.classList.toggle("hidden");

        const isHidden = adminContent.classList.contains("hidden");

        toggleAdmin.textContent = isHidden
            ? "Open Manager"
            : "Close Manager";

        if (!isHidden) {

            renderInventory();

        }

    });

}


/* CLEAR PRODUCT FORM */

const clearProductForm = document.getElementById("clearProductForm");


if (clearProductForm) {

    clearProductForm.addEventListener("click", function() {

        document.getElementById("productId").value = "";

        document.getElementById("saveProductBtn").textContent =
            "Add Food Item";

    });

}


/* =====================================================
   14. DISPLAY SHOPPING CART
===================================================== */

const cartItems = document.getElementById("cartItems");


function renderCart() {

    if (!cartItems) return;

    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-message">

                <h3>Your cart is empty!</h3>

                <p>Explore our menu and add your favorite meals.</p>

                <a href="menu.html" class="btn btn-primary">
                    Browse Menu
                </a>

            </div>

        `;

        updateOrderSummary();

        return;

    }


    cart.forEach(function(item) {

        const product = products.find(function(product) {

            return product.id === item.id;

        });


        const unavailable = !product || !product.available;


        const cartCard = document.createElement("div");

        cartCard.className = "cart-item";


        cartCard.innerHTML = `

            <div class="cart-item-info">

                <h3>${escapeHTML(item.name)}</h3>

                <p>${formatPrice(item.price)} each</p>

                ${unavailable ? `<span class="sold-out-label">Unavailable</span>` : ""}

                <strong>
                    ${formatPrice(item.price * item.quantity)}
                </strong>

            </div>

            <div class="quantity-controls">

                <button class="quantity-minus">−</button>

                <span>${item.quantity}</span>

                <button class="quantity-plus" ${unavailable ? "disabled" : ""}>+</button>

                <button class="remove-item">Remove</button>

            </div>

        `;


        // DECREASE QUANTITY

        cartCard.querySelector(".quantity-minus").addEventListener("click", function() {

            changeQuantity(item.id, -1);

        });


        // INCREASE QUANTITY

        cartCard.querySelector(".quantity-plus").addEventListener("click", function() {

            changeQuantity(item.id, 1);

        });


        // REMOVE ITEM

        cartCard.querySelector(".remove-item").addEventListener("click", function() {

            removeFromCart(item.id);

        });


        cartItems.appendChild(cartCard);

    });


    updateOrderSummary();

}


/* =====================================================
   15. CHANGE CART QUANTITY
===================================================== */

function changeQuantity(id, amount) {

    const item = cart.find(function(product) {

        return product.id === id;

    });

    if (!item) return;


    const product = products.find(function(product) {

        return product.id === id;

    });

    if (amount > 0 && (!product || !product.available)) {

        alert("This product is unavailable.");

        return;

    }


    item.quantity += amount;


    if (item.quantity <= 0) {

        cart = cart.filter(function(product) {

            return product.id !== id;

        });

    }


    saveStorage(CART_KEY, cart);

    renderCart();

    updateCartCount();

}

/* =====================================================
   16. REMOVE FROM CART
===================================================== */

function removeFromCart(id) {

    cart = cart.filter(function(item) {

        return item.id !== id;

    });


    saveStorage(CART_KEY, cart);

    renderCart();

    updateCartCount();

}


/* =====================================================
   17. ORDER SUMMARY
===================================================== */

const SERVICE_FEE = 10;


function updateOrderSummary() {

    const subtotalElement = document.getElementById("subtotal");

    const serviceFeeElement = document.getElementById("serviceFee");

    const grandTotalElement = document.getElementById("grandTotal");


    const subtotal = cart.reduce(function(total, item) {

        return total + (item.price * item.quantity);

    }, 0);


    const fee = subtotal > 0 ? SERVICE_FEE : 0;

    const grandTotal = subtotal + fee;


    if (subtotalElement) {

        subtotalElement.textContent = formatPrice(subtotal);

    }

    if (serviceFeeElement) {

        serviceFeeElement.textContent = formatPrice(fee);

    }

    if (grandTotalElement) {

        grandTotalElement.textContent = formatPrice(grandTotal);

    }

}


/* =====================================================
   18. CHECKOUT AND PLACE ORDER
===================================================== */

const checkoutForm = document.getElementById("checkoutForm");


if (checkoutForm) {

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();


        if (cart.length === 0) {

            alert("Your cart is empty. Please add items first.");

            return;

        }


        const unavailableItem = cart.some(function(item) {

            const product = products.find(function(product) {

                return product.id === item.id;

            });

            return !product || !product.available;

        });


        if (unavailableItem) {

            alert("Please remove unavailable products before checkout.");

            return;

        }


        const customerName =
            document.getElementById("customerName").value.trim();

        const address =
            document.getElementById("address").value.trim();

        const customerPhone =
            document.getElementById("customerPhone").value.trim();

        const orderType =
            document.getElementById("orderType").value;

        const orderNotes =
            document.getElementById("orderNotes").value.trim();

        const paymentMethod =
            document.getElementById("paymentMethod").value;


        if (!customerName || !customerPhone) {

            alert("Please complete your customer information.");

            return;

        }


        if (orderType === "Delivery (demo)" && !address) {

            alert("Please enter your delivery address.");

            return;

        }


        const subtotal = cart.reduce(function(total, item) {

            return total + item.price * item.quantity;

        }, 0);


        const serviceFee = subtotal > 0 ? SERVICE_FEE : 0;


        const newOrder = {

            orderId: "CC-" + Date.now(),

            customerName: customerName,

            address: address,

            customerPhone: customerPhone,

            orderType: orderType,

            paymentMethod: paymentMethod,

            notes: orderNotes,

            items: cart.map(function(item) {

                return { ...item };

            }),

            subtotal: subtotal,

            serviceFee: serviceFee,

            total: subtotal + serviceFee,

            date: new Date().toLocaleString(),

            status: "Placed"

        };


        orders.push(newOrder);

        saveStorage(ORDER_KEY, orders);


        // CLEAR CART AFTER CHECKOUT

        cart = [];

        saveStorage(CART_KEY, cart);


        checkoutForm.reset();

        renderCart();

        updateCartCount();

        renderOrderHistory();


        alert(
            "Thank you, " + customerName +
            "! Your order has been placed successfully.\n\n" +
            "Order Number: " + newOrder.orderId +
            "\nTotal: " + formatPrice(newOrder.total)
        );

    });

}


/* =====================================================
   19. DISPLAY PREVIOUS ORDERS
===================================================== */

const orderHistory = document.getElementById("orderHistory");


function renderOrderHistory() {

    if (!orderHistory) return;

    orderHistory.innerHTML = "";


    if (orders.length === 0) {

        orderHistory.innerHTML = `

            <p class="empty-message">
                No previous orders yet.
            </p>

        `;

        return;

    }


    orders.slice().reverse().forEach(function(order) {

        const orderCard = document.createElement("div");

        orderCard.className = "history-item";


        const itemNames = order.items.map(function(item) {

            return escapeHTML(item.name) +
                " × " + Number(item.quantity);

        }).join(", ");


        orderCard.innerHTML = `

            <h3>Order ${escapeHTML(order.orderId)}</h3>

            <p><strong>Customer:</strong>
                ${escapeHTML(order.customerName)}
            </p>

            <p><strong>Items:</strong> ${itemNames}</p>

            <p><strong>Date:</strong> ${escapeHTML(order.date)}</p>

            <p><strong>Order Type:</strong>
                ${escapeHTML(order.orderType)}
            </p>

            <p><strong>Total:</strong>
                ${formatPrice(order.total)}
            </p>

            <p><strong>Status:</strong>
                ${escapeHTML(order.status)}
            </p>

        `;


        orderHistory.appendChild(orderCard);

    });

}


/* =====================================================
   20. UPDATE WEBSITE AFTER CHANGES
===================================================== */

function refreshWebsite() {

    renderMenu(
        searchInput ? searchInput.value : "",
        selectedCategory
    );

    renderFeaturedMeals();

    renderInventory();

    renderCart();

    updateCartCount();

}


/* =====================================================
   21. AUTOMATIC CURRENT YEAR
===================================================== */

document.querySelectorAll(".current-year").forEach(function(element) {

    element.textContent = new Date().getFullYear();

});


/* =====================================================
   22. INITIALIZE WEBSITE
===================================================== */

document.addEventListener("DOMContentLoaded", function() {

    renderMenu();

    renderFeaturedMeals();

    renderInventory();

    renderCart();

    renderOrderHistory();

    updateCartCount();

    updateOrderSummary();

});

