const products = [
    { id: 1, name: "Продукт 1", price: 100, image: "https://via.placeholder.com/150" },
    { id: 2, name: "Продукт 2", price: 150, image: "https://via.placeholder.com/150" },
    { id: 3, name: "Продукт 3", price: 200, image: "https://via.placeholder.com/150" }
];

let cart = [];

function displayProducts() {
    const productList = document.getElementById("product-list");
    products.forEach(product => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product");
        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h2>${product.name}</h2>
            <p>Ціна: ${product.price} грн</p>
            <button onclick="addToCart(${product.id})">Добавити до кошика</button>
        `;
        productList.appendChild(productDiv);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartCount();
}

function updateCartCount() {
    const cartButton = document.getElementById("cart-button");
    cartButton.innerText = `Кошик (${cart.length})`;
}

displayProducts();