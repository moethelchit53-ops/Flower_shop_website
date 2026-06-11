// Add item to cart function
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = { name, price, quantity: 1 };

    // Check if item already exists in cart
    const existingItem = cart.find(i => i.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(item);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(name + ' added to cart!');
}

function startCountdown(hours, minutes, seconds) {
    let countdownDate =
        new Date().getTime() +
        (hours * 60 * 60 * 1000) +
        (minutes * 60 * 1000) +
        (seconds * 1000);

    const timerInterval = setInterval(function () {
        let now = new Date().getTime();
        let distance = countdownDate - now;

        let hours = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );

        let minutes = Math.floor(
            (distance % (1000 * 60 * 60)) / (1000 * 60)
        );

        let seconds = Math.floor(
            (distance % (1000 * 60)) / 1000
        );

        document.getElementById("hours").innerHTML =
            String(hours).padStart(2, '0');

        document.getElementById("minutes").innerHTML =
            String(minutes).padStart(2, '0');

        document.getElementById("seconds").innerHTML =
            String(seconds).padStart(2, '0');

        if (distance < 0) {
            clearInterval(timerInterval);
            document.querySelector(".flash-sale .timer").innerHTML =
                "SALE ENDED";
        }
    }, 1000);
}

// Initialize the countdown with 5 hours, 0 minutes, and 0 seconds
startCountdown(5, 0, 0);