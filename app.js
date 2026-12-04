const API_URL = "https://6b126701346a7b14ea74eec7.mockapi.io/products";

let cart = [];
let allProducts = [];


async function loadProducts() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("API loading failed");
        }

        allProducts = await response.json();

        displayProducts(allProducts);

    } catch (error) {

        console.log(error);

        document.getElementById("productList").innerHTML =
            "<p class='text-center text-danger'>Products loading failed!</p>";
    }
}


function displayProducts(products) {

    let output = "";

    if (products.length === 0) {

        output = "<h5 class='text-center'>No Products Found!</h5>";

    } else {

        products.forEach(product => {

            output += `
                <div class="col-md-4 col-lg-3 mb-4">

                    <div class="product-card">

                        <img src="${product.image || 'https://placehold.co/300x200'}"
                             alt="${product.name}">

                        <h5>${product.name}</h5>

                        <p>${product.description || ""}</p>

                        <p>Category: ${product.category || "General"}</p>

                        <h6>Rs. ${product.price}</h6>

                        <button onclick="addToCart('${product.id}')">
                            Add to Cart
                        </button>

                    </div>

                </div>
            `;

        });
    }

    document.getElementById("productList").innerHTML = output;
}


function searchProducts() {

    const searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const filteredProducts = allProducts.filter(product =>

        product.name.toLowerCase().includes(searchValue)

    );

    displayProducts(filteredProducts);
}


function addToCart(productId) {

    const existingItem = cart.find(item =>

        item.id === productId

    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: productId,
            quantity: 1
        });

    }

    updateCart();
}


function updateCart() {

    let output = "";
    let total = 0;
    let count = 0;

    cart.forEach(item => {

        const product = allProducts.find(p =>

            String(p.id) === String(item.id)

        );

        if (!product) return;

        const itemTotal = Number(product.price) * item.quantity;

        total += itemTotal;

        count += item.quantity;

        output += `
            <tr>

                <td>${product.name}</td>

                <td>Rs. ${product.price}</td>

                <td>${item.quantity}</td>

                <td>Rs. ${itemTotal}</td>

                <td>
                    <button
                        class="btn btn-danger btn-sm"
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

    cart = cart.filter(item =>

        item.id !== productId

    );

    updateCart();
}


function clearCart() {

    cart = [];

    updateCart();
}


loadProducts();

