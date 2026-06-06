/* =========================
   CART STORAGE
========================= */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* =========================
   ADD TO CART
========================= */

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCart();

    showToast();
}

/* =========================
   UPDATE CART
========================= */

function updateCart() {

    let cartItems =
        document.getElementById("cart-items");

    let cartCount =
        document.getElementById("cart-count");

    let cartTotal =
        document.getElementById("cart-total");

    if (!cartItems || !cartCount || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `

        <div class="cart-item">

            <div>

                <h4>${item.name}</h4>

                <p>${item.price} JD</p>

            </div>

            <button class="remove-btn"
            onclick="removeFromCart(${index})">

            ✖

            </button>

        </div>

        `;
    });

    cartCount.innerText = cart.length;

    cartTotal.innerText =
        "المجموع: " + total + " JD";
}

/* =========================
   REMOVE ITEM
========================= */

function removeFromCart(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart",
        JSON.stringify(cart));

    updateCart();
}

/* =========================
   TOGGLE CART
========================= */

function toggleCart() {

    document
        .getElementById("cart-panel")
        .classList.toggle("active");
}

/* =========================
   TOAST
========================= */

function showToast() {

    let toast =
        document.getElementById("toast");

    if (!toast) return;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);
}

/* =========================
   CHECKOUT
========================= */

function goToCheckout() {

    window.location.href =
        "checkout.html";
}

/* =========================
   LOAD
========================= */

window.onload = () => {

    updateCart();
};