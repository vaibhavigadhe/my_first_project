// Cake Forever - JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Mobile Menu
    const menuBtn = document.querySelector(".menu-btn");
    const navMenu = document.querySelector(".nav-menu");

    if (menuBtn && navMenu) {
        menuBtn.addEventListener("click", function () {
            navMenu.classList.toggle("active");
        });
    }

    // Close mobile menu after clicking a link
    const navLinks = document.querySelectorAll(".nav-menu a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            if (navMenu) {
                navMenu.classList.remove("active");
            }
        });
    });

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");

            if (targetId && targetId !== "#") {
                const target = document.querySelector(targetId);

                if (target) {
                    e.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }
        });
    });

    // Order buttons
    const orderButtons = document.querySelectorAll(
        ".order-btn, .order-button, .buy-btn"
    );

    orderButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            alert("Thank you for choosing Cake Forever! 🎂❤️");
        });
    });

    // Contact form
    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            alert(
                "Thank you for contacting Cake Forever! 🎂\nWe will get back to you soon. ❤️"
            );

            contactForm.reset();
        });
    }

    // Scroll to top button
    const topButton = document.querySelector("#topButton");

    if (topButton) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 300) {
                topButton.style.display = "block";
            } else {
                topButton.style.display = "none";
            }
        });

        topButton.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // Welcome message
    console.log("🎂 Cake Forever website loaded successfully! ❤️");
// ================= CART SYSTEM =================

    let cart = [];

    const cartBtn = document.querySelector("#cartBtn");
    const cartModal = document.querySelector("#cartModal");
    const closeCart = document.querySelector("#closeCart");
    const cartItems = document.querySelector("#cartItems");
    const cartTotal = document.querySelector("#cartTotal");
    const cartCount = document.querySelector("#cartCount");

    // Add to Cart buttons
    const addCartButtons = document.querySelectorAll(".add-cart");

    addCartButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const name = this.getAttribute("data-name");
            const price = Number(this.getAttribute("data-price"));

            cart.push({
                name: name,
                price: price
            });

            updateCart();

            alert(name + " added to cart! 🎂🛒");
        });

    });

    // Update Cart
    function updateCart() {

        cartItems.innerHTML = "";

        if (cart.length === 0) {

            cartItems.innerHTML =
                '<p class="empty-cart">Your cart is empty.</p>';

        } else {

            cart.forEach(function (item, index) {

                const cartItem = document.createElement("div");

                cartItem.className = "cart-item";

                cartItem.innerHTML = `
                    <div>
                        <h3>${item.name}</h3>
                        <p>₹${item.price}</p>
                    </div>

                    <button class="remove-item" data-index="${index}">
                        Remove
                    </button>
                `;

                cartItems.appendChild(cartItem);
            });
        }

        // Total price
        let total = 0;

        cart.forEach(function (item) {
            total += item.price;
        });

        cartTotal.textContent = "₹" + total;

        // Cart count
        cartCount.textContent = cart.length;

        // Remove item
        document.querySelectorAll(".remove-item").forEach(function (button) {

            button.addEventListener("click", function () {

                const index = Number(this.getAttribute("data-index"));

                cart.splice(index, 1);

                updateCart();
            });

        });
    }

    // Open Cart
    console.log("Cart Button:",cartBtn);
    console.log("Cart Model:",cartModal);
    if (cartBtn && cartModal) {
        cartBtn.addEventListener("click", function () {
            cartModal.classList.add("active");
            updateCart();
        });
    }

    // Close Cart
    if (closeCart) {
        closeCart.addEventListener("click", function () {
            cartModal.classList.remove("active");
        });
    }

    // Close cart when clicking outside
    if (cartModal) {
        cartModal.addEventListener("click", function (e) {

            if (e.target === cartModal) {
                cartModal.classList.remove("active");
            }

        });
    }
});