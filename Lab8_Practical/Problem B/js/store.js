
// =========================================
// 1. SHOPPING CART DATA
// =========================================

let cart = [];

// =========================================
// 2. SELECT HTML ELEMENTS
// =========================================

const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const toastMessage = document.getElementById("toast-message");

const toastElement = document.getElementById("cartToast");
const cartToast = new bootstrap.Toast(toastElement);

// =========================================
// 3. ADD PRODUCT TO CART
// =========================================

const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const productName = button.getAttribute("data-name");
        const productPrice = Number(button.getAttribute("data-price"));

        cart.push({
            name: productName,
            price: productPrice
        });

        updateCart();

        // Show toast notification
        toastMessage.textContent = productName + " added to cart!";
        cartToast.show();

    });

});

// =========================================
// 4. UPDATE CART COUNTER AND TOTAL
// =========================================

function updateCart() {

    // Update cart badge
    cartCount.textContent = cart.length;

    // Calculate total price
    let total = 0;

    cart.forEach(function (item) {
        total += item.price;
    });

    cartTotal.textContent = total.toFixed(2);

    // Update cart item list
    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <li class="list-group-item text-muted">
                Your cart is empty.
            </li>
        `;

    } else {

        cart.forEach(function (item) {

            const listItem = document.createElement("li");

            listItem.className = "list-group-item";

            listItem.innerHTML = `
                <span>${item.name}</span>
                <strong>RM ${item.price.toFixed(2)}</strong>
            `;

            cartItems.appendChild(listItem);

        });

    }

}

// =========================================
// 5. CONTACT FORM
// =========================================

const contactForm = document.querySelector(".contact-section form");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (contactForm.checkValidity()) {

        alert("Thank you! Your message has been received.");

        contactForm.reset();

    } else {

        contactForm.reportValidity();

    }

});
