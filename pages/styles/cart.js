function loadCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartTable = document.getElementById('cartTableBody');

    cartTable.innerHTML = '';

    if (cart.length === 0) {
        cartTable.innerHTML =
            `<tr><td colspan="4" class="empty-message">No Products In The Shopping Cart</td></tr>`;
    } else {
        let totalPrice = 0;

        cart.forEach((item) => {
            const itemTotal = item.price * item.quantity;
            totalPrice += itemTotal;

            cartTable.innerHTML += `
                <tr>
                    <td>${item.name}</td>
                    <td>₱${item.price}</td>
                    <td>${item.quantity}</td>
                    <td>₱${itemTotal}</td>
                </tr>
            `;
        });

        cartTable.innerHTML += `
            <tr>
                <td colspan="3" style="text-align:right;font-weight:bold;">
                    Total
                </td>
                <td style="font-weight:bold;">
                    ₱${totalPrice}
                </td>
            </tr>
        `;
    }
}

function clearCart() {
    localStorage.removeItem('cart');
    loadCart();
    alert('Cart has been cleared.');
}

window.onload = loadCart;