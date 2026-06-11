function loadCheckout() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalAmountElement = document.getElementById('TotalAmount');

    let totalPrice = 0;

    if (cart.length === 0) {
        totalAmountElement.innerText = "0.00";
        return;
    }

    cart.forEach((item) => {
        totalPrice += item.price * item.quantity;
    });

    totalAmountElement.innerText = totalPrice;
}

function goToOrderSummary() {
    window.location.href = "order_summary.html";
}

function goToQr() {
    window.location.href = "qr.html";
}

function goToCod() {
    window.location.href = "cod.html";
}

function goToMobileBanking() {
    window.location.href = "mobile_banking.html";
}

window.onload = loadCheckout;