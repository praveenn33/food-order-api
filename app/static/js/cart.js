
// Get cart data
function getCart() {
    try {
        return JSON.parse(localStorage.getItem("cart")) || [];
    } catch (error) {
        return [];
    }
}

// Save cart data
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

// Add food to cart
function addToCart(id, name, price) {

    let cart = getCart();

    id = Number(id);
    price = Number(price);

    let item = cart.find(food => Number(food.id) === id);

    if (item) {
        item.quantity = Number(item.quantity) + 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart(cart);

    alert(name + " added to cart!");
}

// Update cart count
function updateCartCount() {

    let cart = getCart();

    let count = cart.reduce((sum, item) => {
        return sum + Number(item.quantity);
    }, 0);

    document.querySelectorAll("#cart-count").forEach(element => {
        element.textContent = count;
    });
}

// Display cart items
function renderCart() {

    let cartItems = document.getElementById("cart-items");
    let totalPrice = document.getElementById("total-price");

    if (!cartItems || !totalPrice) {
        return;
    }

    let cart = getCart();
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center p-5">
                <h4>Your cart is empty!</h4>
                <p>Add some delicious food from our menu.</p>
                <a href="/menu" class="btn btn-warning">
                    Explore Menu
                </a>
            </div>
        `;

        totalPrice.textContent = "0";
        return;
    }

    cartItems.innerHTML = cart.map(item => {

        let subtotal = Number(item.price) * Number(item.quantity);

        total += subtotal;

        return `
            <div class="card shadow-sm mb-3 p-3">
                <div class="row align-items-center">

                    <div class="col-md-3">
                        <h5>${item.name}</h5>
                    </div>

                    <div class="col-md-2">
                        Price: ₹${item.price}
                    </div>

                    <div class="col-md-3">
                        <button class="btn btn-secondary"
                            onclick="changeQuantity(${item.id}, -1)">-</button>

                        <span class="mx-3">${item.quantity}</span>

                        <button class="btn btn-secondary"
                            onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>

                    <div class="col-md-2">
                        <strong>₹${subtotal}</strong>
                    </div>

                    <div class="col-md-2">
                        <button class="btn btn-danger"
                            onclick="removeItem(${item.id})">
                            Remove
                        </button>
                    </div>

                </div>
            </div>
        `;

    }).join("");

    totalPrice.textContent = total;
}

// Change quantity
function changeQuantity(id, change) {

    let cart = getCart();

    let item = cart.find(food => Number(food.id) === Number(id));

    if (!item) return;

    item.quantity = Number(item.quantity) + change;

    if (item.quantity <= 0) {
        cart = cart.filter(food => Number(food.id) !== Number(id));
    }

    saveCart(cart);
}

// Remove food
function removeItem(id) {

    let cart = getCart();

    cart = cart.filter(food => Number(food.id) !== Number(id));

    saveCart(cart);
}

// Checkout
function checkout() {

    let cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Checkout feature coming soon!");
}

// Initialize everything
document.addEventListener("DOMContentLoaded", function () {

    console.log("Cart JavaScript loaded successfully");

    updateCartCount();
    renderCart();

    // Add event listeners to menu buttons
    document.querySelectorAll(".add-cart-btn").forEach(button => {

        button.addEventListener("click", function () {

            let id = Number(this.dataset.id);
            let name = this.dataset.name;
            let price = Number(this.dataset.price);

            addToCart(id, name, price);

        });

    });

});