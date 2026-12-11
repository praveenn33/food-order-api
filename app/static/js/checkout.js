
// Get cart data
function getCart() {
    try {
        return JSON.parse(localStorage.getItem("cart")) || [];
    } catch (error) {
        return [];
    }
}

// Calculate total amount
function calculateCheckoutTotal() {
    let cart = getCart();

    let total = 0;

    cart.forEach(item => {
        total += Number(item.price) * Number(item.quantity);
    });

    document.getElementById("checkout-total").textContent = total;

    return total;
}

// Place Order
document.addEventListener("DOMContentLoaded", function () {

    let cart = getCart();

    // Check empty cart
    if (cart.length === 0) {
        alert("Your cart is empty!");
        window.location.href = "/menu";
        return;
    }

    calculateCheckoutTotal();

    // Handle checkout form
    document.getElementById("checkout-form").addEventListener("submit", function (event) {

        event.preventDefault();

        let name = document.getElementById("customer-name").value.trim();
        let phone = document.getElementById("customer-phone").value.trim();
        let address = document.getElementById("customer-address").value.trim();

        if (!name || !phone || !address) {
            alert("Please fill all delivery details!");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Please enter a valid 10-digit phone number!");
            return;
        }

        let total = calculateCheckoutTotal();

        // Create order
        let order = {
            orderId: "FOOD" + Date.now(),
            customerName: name,
            phone: phone,
            address: address,
            items: cart,
            totalAmount: total,
            orderDate: new Date().toLocaleString(),
            status: "Order Placed"
        };

        // Save order
        localStorage.setItem("lastOrder", JSON.stringify(order));

        // Clear cart
        localStorage.removeItem("cart");

        alert("Your order has been placed successfully!");

        // Go to confirmation page
        window.location.href = "/order-confirmation";

    });

});