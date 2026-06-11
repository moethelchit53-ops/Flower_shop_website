// Load checkout items from localStorage
function loadCheckout() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const checkoutTable = document.getElementById('checkoutTableBody');
    checkoutTable.innerHTML = '';

    if (cart.length === 0) {
        checkoutTable.innerHTML = `<tr><td colspan="6">Your Cart is Empty</td></tr>`;
    } else {
        let totalPrice = 0;

        cart.forEach((item) => {
            const itemTotal = item.price * item.quantity;
            totalPrice += itemTotal;

            checkoutTable.innerHTML += `
                <tr>
                    <td>${item.name}</td>
                    <td>₱${item.price}</td>
                    <td>${item.quantity}</td>
                    <td>₱${itemTotal}</td>
                </tr>
            `;
        });

        checkoutTable.innerHTML += `
            <tr class="total-row">
                <td colspan="3" style="text-align: right;">Total</td>
                <td>₱${totalPrice}</td>
            </tr>
        `;
    }
}

// Confirm purchase and clear cart
function confirmPurchase() {
    const year = document.getElementById('delivery-year').value;
    const month = document.getElementById('delivery-month').value;
    const date = document.getElementById('delivery-date').value;
    const hour = document.getElementById('delivery-hour').value;
    const minute = document.getElementById('delivery-minute').value;

    if (
        year === "Year" ||
        month === "Month" ||
        date === "Date" ||
        hour === "Hour" ||
        minute === "Minute"
    ) {
        alert("Please fill in all delivery details.");
        return;
    }

    alert("Thank you for your purchase!");
    localStorage.removeItem('cart');
    window.location.href = "index.html";
}

// Return to cart page
function goToCart() {
    window.location.href = "cart.html";
}

// Load checkout data when page opens
window.onload = loadCheckout;