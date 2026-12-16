
// FOOD MENU

const products = [
    {
        id: 1,
        name: "Assorted Jollof with Chicken",
        price: 65,
        description: "Delicious jollof rice with chicken.",
        image: "Images/Assorded jollof rice.jpg"
    },
    {
        id: 2,
        name: "Boiled yam with kontomire stew",
        price: 95,
        description: "Delicious yam with kontomire stew.",
        image: "Images/yam.jpg"
    },
    {
        id: 3,
        name: "Fried Chicken",
        price: 80,
        description: "Crispy and tasty fried chicken.",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600"
    },
    {
        id: 4,
        name: "French Fries",
        price: 40,
        description: "Golden and crispy French fries.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
    },
    {
        id: 5,
        name: "Chicken Wrap",
        price: 55,
        description: "Fresh chicken wrap with vegetables.",
        image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600"
    },
    {
        id: 6,
        name: "Fresh Drink",
        price: 15,
        description: "Refreshing cold drink.",
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600"
    }
];

// SHOPPING CART

let cart = [];

// DISPLAY FOOD MENU

function displayProducts() {

    const menu = document.getElementById("menu-container");

    menu.innerHTML = products.map(product => `
        <div class="food-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="food-details">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <span class="price">
                    GH₵${product.price.toFixed(2)}
                </span>

                <button class="add-button"
                    onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        </div>
    `).join("");
}

// ADD FOOD TO CART

function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

    alert(product.name + " added to cart!");
}

// UPDATE SHOPPING CART

function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const totalPrice = document.getElementById("total-price");

    let total = 0;

    let count = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div>
                    <strong>${item.name}</strong>
                    <p>GH₵${item.price.toFixed(2)}</p>
                    <p>Quantity: ${item.quantity}</p>
                </div>

                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">
                        −
                    </button>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                    <button onclick="removeItem(${item.id})">
                        Remove
                    </button>
                </div>

            </div>

        `;

    });

    cartCount.textContent = count;

    totalPrice.textContent = total.toFixed(2);
}

// CHANGE QUANTITY

function changeQuantity(id, amount) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(product => product.id !== id);

    }

    updateCart();
}

// REMOVE ITEM

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();
}

// SHOW CART

function showCart() {

    document.getElementById("cart-modal").style.display = "flex";

}

// HIDE CART

function hideCart() {

    document.getElementById("cart-modal").style.display = "none";

}

// CHECKOUT

function checkout() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

        return;

    }

    let total = 0;

    let message = "Hello Unique Fast Food! I want to place an order.\n\n";

    cart.forEach(item => {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        message += `${item.name} x ${item.quantity} = GH₵${subtotal.toFixed(2)}\n`;

    });

    message += `\nTotal: GH₵${total.toFixed(2)}`;

    message += "\n\nPlease confirm my order.";

    // Replace this with your actual WhatsApp number.
    // Ghana format: 233 followed by your number without the first zero.

    const phoneNumber = "0504220062";

    if (phoneNumber === "0504220062") {

        alert("Please add your business WhatsApp number in script.js.");

        return;

    }

    const whatsappURL =
        "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

}

// INITIALIZE WEBSITE

displayProducts();

updateCart();
