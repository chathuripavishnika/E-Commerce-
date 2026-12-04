
const API_URL = "https://6b126701346a7b14ea74eec7.mockapi.io/products";

let cart = [];

async function loadProducts() {
    try {
        const response = await fetch(API_URL);

        const products = await response.json();

        displayProducts(products);

    } catch (error) {
        console.log("Error loading products:", error);
        document.getElementById("productList").innerHTML =
            "<p>Unable to load products.</p>";
    }
}

function displayProducts(products) {

    let output = "";

    products.forEach(product => {

        output += `
            <div class="col-md-4 col-lg-3">
                <div class="product-card">

                    <img src="${product.image || 'https://placehold.co/300x200'}" alt="${product.name}">

                    <h5>${product.name}</h5>

                    <p>${product.description || ""}</p>

                    <h6>Rs. ${product.price}</h6>

                    <button onclick="addToCart('${product.id}')">
                        Add to Cart
                    </button>

                </div>
            </div>
        `;
    });

    document.getElementById("productList").innerHTML = output;
}

function addToCart(productId) {

    const productElement = cart.find(
        item => item.id === productId
    );

    if (productElement) {
        productElement.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    updateCart();
}

async function updateCart() {

    const response = await fetch(API_URL);
    const products = await response.json();

    let output = "";
    let total = 0;
    let count = 0;

    cart.forEach(item => {

        const product = products.find(
            p => String(p.id) === String(item.id)
        );

        if (!product) return;

        let itemTotal = Number(product.price) * item.quantity;

        total += itemTotal;
        count += item.quantity;

        output += `
            <tr>
                <td>${product.name}</td>
                <td>Rs. ${product.price}</td>
                <td>${item.quantity}</td>
                <td>Rs. ${itemTotal}</td>
                <td>
                    <button class="btn btn-danger btn-sm"
                    onclick="removeFromCart('${item.id}')">
                        Remove
                    </button>
                </td>
            </tr>
        `;
    });

    document.getElementById("cartItems").innerHTML = output;

    document.getElementById("grandTotal").innerText = total;

    document.getElementById("cartCount").innerText = count;
}

function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    updateCart();
}

loadProducts();
