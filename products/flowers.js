// Add item to cart function
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const item = {
        name,
        price,
        quantity: 1
    };

    const existingItem = cart.find(i => i.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(item);
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    alert(name + ' added to cart!');
}