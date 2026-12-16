document.addEventListener("DOMContentLoaded", function () {
    const cart = [];
    const badgeEl = document.getElementById("cartCountBadge");
    const cartListEl = document.getElementById("cartItemsList");
    const cartTotalEl = document.getElementById("cartTotal");
    const clearCartBtn = document.getElementById("clearCartBtn");
    const toastEl = document.getElementById("cartToast");
    const toastBodyEl = document.getElementById("cartToastBody");
    const addButtons = document.querySelectorAll(".add-to-cart-btn");
    const navLinks = document.querySelectorAll(".tz-navbar .nav-link");

    const toastInstance = toastEl ? new bootstrap.Toast(toastEl, { delay: 2200 }) : null;

    function formatRM(amount) {
        return "RM " + amount.toFixed(2);
    }

    function renderCart() {
        const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
        const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

        if (badgeEl) {
            badgeEl.textContent = String(totalCount);
        }

        if (cartListEl) {
            cartListEl.innerHTML = "";
            if (cart.length === 0) {
                const emptyLi = document.createElement("li");
                emptyLi.className = "list-group-item text-muted";
                emptyLi.textContent = "Your cart is currently empty.";
                cartListEl.appendChild(emptyLi);
            } else {
                cart.forEach(function (item) {
                    const li = document.createElement("li");
                    li.className = "list-group-item d-flex justify-content-between align-items-center";
                    li.innerHTML =
                        "<span>" +
                        item.name +
                        " <small class=\"text-muted\">x" +
                        item.qty +
                        "</small></span><strong>" +
                        formatRM(item.price * item.qty) +
                        "</strong>";
                    cartListEl.appendChild(li);
                });
            }
        }

        if (cartTotalEl) {
            cartTotalEl.textContent = formatRM(totalPrice);
        }
    }

    addButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const name = btn.getAttribute("data-name");
            const price = parseFloat(btn.getAttribute("data-price")) || 0;

            const existing = cart.find(function (entry) {
                return entry.name === name;
            });

            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({ name: name, price: price, qty: 1 });
            }

            renderCart();

            if (toastBodyEl && toastInstance) {
                toastBodyEl.textContent = name + " added to your cart.";
                toastInstance.show();
            }
        });
    });

    if (clearCartBtn) {
        clearCartBtn.addEventListener("click", function () {
            cart.length = 0;
            renderCart();
        });
    }

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.forEach(function (item) {
                item.classList.remove("active");
                item.removeAttribute("aria-current");
            });
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        });
    });

    renderCart();
});