// MOBILE NAVIGATION

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {

    menuToggle.addEventListener('click', () => {

        navLinks.classList.toggle('open');

        menuToggle.setAttribute(
            'aria-expanded',
            navLinks.classList.contains('open')
        );

    });

}


// HOMEPAGE IMAGE SLIDER

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

let currentSlide = 0;
let sliderTimer;

function showSlide(index) {

    if (slides.length === 0) return;

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {

        slide.classList.toggle(
            'active',
            i === currentSlide
        );

    });

    dots.forEach((dot, i) => {

        dot.classList.toggle(
            'active',
            i === currentSlide
        );

    });

}


// AUTOMATIC SLIDER

function startSlider() {

    if (slides.length > 1) {

        clearInterval(sliderTimer);

        sliderTimer = setInterval(() => {

            showSlide(currentSlide + 1);

        }, 5000);

    }

}


// NEXT BUTTON

document.querySelector('.next-slide')
?.addEventListener('click', () => {

    showSlide(currentSlide + 1);

    startSlider();

});


// PREVIOUS BUTTON

document.querySelector('.prev-slide')
?.addEventListener('click', () => {

    showSlide(currentSlide - 1);

    startSlider();

});


// SLIDER DOTS

dots.forEach((dot, index) => {

    dot.addEventListener('click', () => {

        showSlide(index);

        startSlider();

    });

});

startSlider();


// CONTACT FORM

const contactForm = document.querySelector('#contactForm');

if (contactForm) {

    contactForm.addEventListener('submit', (event) => {

        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const message = document.querySelector('.form-message');

        if (message) {

            message.textContent =
            'Thank you! Your message is ready. Connect a form service to receive submissions.';

        }

        contactForm.reset();

    });

}
// BREW HAVEN SHOPPING CART

let cart = [];

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

function formatPrice(amount) {
    return "₦" + amount.toLocaleString("en-NG");
}

// ADD PRODUCTS TO CART

document.querySelectorAll(".add-to-cart").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        button.textContent = "Added ✓";

        setTimeout(() => {
            button.textContent = "Add To Cart";
        }, 1000);

    });

});


// UPDATE CART DISPLAY

function updateCart() {

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is currently empty.</p>';

    }

    cart.forEach((item, index) => {

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        const details = document.createElement("div");

        const name = document.createElement("h4");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = formatPrice(item.price);

        const actions = document.createElement("div");
        actions.className = "cart-actions";

        const minus = document.createElement("button");
        minus.textContent = "−";
        minus.setAttribute("aria-label", "Decrease quantity");

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.setAttribute("aria-label", "Increase quantity");

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.className = "remove-item";

        minus.addEventListener("click", () => {
            changeQuantity(index, -1);
        });

        plus.addEventListener("click", () => {
            changeQuantity(index, 1);
        });

        remove.addEventListener("click", () => {
            cart.splice(index, 1);
            updateCart();
        });

        actions.append(minus, quantity, plus, remove);
        details.append(name, price, actions);
        cartItem.append(details);

        cartItems.appendChild(cartItem);

    });

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    cartTotal.textContent = formatPrice(total);

}


// CHANGE QUANTITY

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();

}


// CHECKOUT BUTTON

const checkoutButton = document.getElementById("checkout-button");
const checkoutForm = document.getElementById("checkout-form");

if (checkoutButton && checkoutForm) {

    checkoutButton.addEventListener("click", () => {

        if (cart.length === 0) {
            alert("Please add at least one item to your cart.");
            return;
        }

        checkoutForm.classList.add("show");

        checkoutForm.scrollIntoView({
            behavior: "smooth"
        });

    });

}


// PLACE ORDER THROUGH WHATSAPP

const orderForm = document.getElementById("orderForm");

if (orderForm) {

    orderForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty. Please add some products.");
            return;
        }

        const customerName =
            document.getElementById("customer-name").value.trim();

        const customerPhone =
            document.getElementById("customer-phone").value.trim();

        const customerAddress =
            document.getElementById("customer-address").value.trim();

        const orderNote =
            document.getElementById("order-note").value.trim();

        const total = cart.reduce((sum, item) => {
            return sum + item.price * item.quantity;
        }, 0);

        let orderMessage = "Hello Brew Haven! I want to place an order.\n\n";

        orderMessage += "CUSTOMER DETAILS\n";
        orderMessage += "Name: " + customerName + "\n";
        orderMessage += "Phone: " + customerPhone + "\n";
        orderMessage += "Address: " + customerAddress + "\n\n";

        orderMessage += "ORDER DETAILS\n";

        cart.forEach(item => {
            orderMessage +=
                item.name + " x " + item.quantity +
                " = " + formatPrice(item.price * item.quantity) + "\n";
        });

        orderMessage += "\nTOTAL: " + formatPrice(total);

        if (orderNote) {
            orderMessage += "\n\nAdditional instructions: " + orderNote;
        }

        // REPLACE WITH YOUR BUSINESS WHATSAPP NUMBER.
        // Use country code without + or spaces.
        const whatsappNumber = "07085687848";

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(orderMessage);

        window.open(whatsappURL, "_blank");

    });

}

updateCart();

// BUSINESS CONTACT DETAILS
const whatsappNumber = "2347085687848"; 
const businessEmail = "ekekwechider123@gmail.com";

// CHECKOUT FORM
orderForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (cart.length === 0) {
        alert("Please add items to your cart first.");
        return;
    }

    const customerName = document.getElementById("customerName").value;
    const customerEmail = document.getElementById("customerEmail").value;
    const customerPhone = document.getElementById("customerPhone").value;
    const deliveryAddress = document.getElementById("deliveryAddress").value;

    let orderDetails = "";

    cart.forEach(function (item) {
        orderDetails +=
            `${item.name} x ${item.quantity} - ₦${(item.price * item.quantity).toLocaleString()}\n`;
    });

    const total = cart.reduce(function (sum, item) {
        return sum + item.price * item.quantity;
    }, 0);

    const message = `
BREW HAVEN - NEW ORDER

Customer: ${customerName}
Email: ${customerEmail}
Phone: ${customerPhone}
Delivery Address: ${deliveryAddress}

ORDER DETAILS:
${orderDetails}

TOTAL: ₦${total.toLocaleString()}
`;

    // WhatsApp checkout
    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    // Email checkout
    const emailURL =
        `mailto:${businessEmail}?subject=${encodeURIComponent("New Brew Haven Order")}&body=${encodeURIComponent(message)}`;

    // Open both checkout options
    window.open(whatsappURL, "_blank");
    window.location.href = emailURL;
});