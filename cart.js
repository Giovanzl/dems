// ================================================================
// FILE: cart.js
// PURPOSE: Cart logic – load, save, add, remove, render, and update checkout summary
// ================================================================
(function() {
    'use strict';

    const STORAGE_KEY = 'spacebar_cart';
    let cart = [];

    // ----- Load / Save -----
    function loadCart() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            cart = data ? JSON.parse(data) : [];
        } catch { cart = []; }
        return cart;
    }

    function saveCart() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        window.dispatchEvent(new Event('cartUpdated'));
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        window.updateCartBadge(count);
        // Also update checkout summary if on checkout page
        if (document.getElementById('checkoutItems')) {
            window.updateCheckoutSummaryUI();
        }
    }

    // ----- Add to Cart (global) -----
    window.addToCart = function(id, name, price, img, quantity = 1) {
        loadCart();
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({ id, name, price, img, quantity, time: 15 });
        }
        saveCart();
        window.showToast(name + ' added to cart!', 'fa-check-circle');
    };

    // ----- Render Cart (for cart page) -----
    function renderCart() {
        const container = document.getElementById('cartItemsContainer');
        const empty = document.getElementById('emptyCart');
        const subtotalEl = document.getElementById('cartSubtotal');
        const totalEl = document.getElementById('cartTotal');
        const timeEl = document.getElementById('cartTime');
        if (!container) return; // not cart page

        loadCart();

        if (cart.length === 0) {
            container.innerHTML = '';
            if (empty) empty.classList.remove('d-none');
            if (subtotalEl) subtotalEl.textContent = '₱0';
            if (totalEl) totalEl.textContent = '₱0';
            if (timeEl) timeEl.textContent = '0 min';
            updateCheckoutSummaryUI();
            return;
        }
        if (empty) empty.classList.add('d-none');

        let subtotal = 0;
        let maxTime = 0;
        container.innerHTML = '';

        cart.forEach(item => {
            const totalPrice = item.price * item.quantity;
            subtotal += totalPrice;
            const time = item.time || 15;
            maxTime = Math.max(maxTime, time);

            const div = document.createElement('div');
            div.className = 'cart-item mb-3';
            const imgSrc = item.img || 'https://picsum.photos/seed/' + item.id + '/70/70';
            div.innerHTML = `
                <img src="${imgSrc}" alt="${item.name}" class="cart-img" />
                <div class="cart-info">
                    <div class="cart-name">${item.name}</div>
                    <div class="cart-price">₱${item.price}</div>
                </div>
                <div class="cart-qty">
                    <button class="qty-dec" data-id="${item.id}"><i class="fas fa-minus"></i></button>
                    <span>${item.quantity}</span>
                    <button class="qty-inc" data-id="${item.id}"><i class="fas fa-plus"></i></button>
                </div>
                <button class="cart-remove" data-id="${item.id}"><i class="fas fa-trash-alt"></i></button>
            `;
            container.appendChild(div);
        });

        if (subtotalEl) subtotalEl.textContent = '₱' + subtotal.toLocaleString();
        if (totalEl) totalEl.textContent = '₱' + subtotal.toLocaleString();
        if (timeEl) timeEl.textContent = maxTime + ' min';

        // Also update checkout summary if present
        updateCheckoutSummaryUI();

        // Attach events
        container.querySelectorAll('.qty-dec').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.dataset.id);
                updateQuantity(id, -1);
            });
        });
        container.querySelectorAll('.qty-inc').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.dataset.id);
                updateQuantity(id, 1);
            });
        });
        container.querySelectorAll('.cart-remove').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.dataset.id);
                removeFromCart(id);
            });
        });
    }

    // ----- Update Quantity -----
    function updateQuantity(id, delta) {
        loadCart();
        const item = cart.find(i => i.id === id);
        if (!item) return;
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        saveCart();
        renderCart();
    }

    // ----- Remove from Cart -----
    function removeFromCart(id) {
        loadCart();
        cart = cart.filter(item => item.id !== id);
        saveCart();
        renderCart();
        window.showToast('Removed from cart', 'fa-trash-alt');
    }

    // ----- UPDATE CHECKOUT SUMMARY (exposed globally) -----
    window.updateCheckoutSummaryUI = function() {
        const items = loadCart();
        const itemsCount = items.length;
        let subtotal = 0;
        let maxTime = 0;
        items.forEach(item => {
            subtotal += item.price * item.quantity;
            const time = item.time || 15;
            maxTime = Math.max(maxTime, time);
        });

        const itemsEl = document.getElementById('checkoutItems');
        const subEl = document.getElementById('checkoutSubtotal');
        const timeEl = document.getElementById('checkoutTime');
        const totalEl = document.getElementById('checkoutTotal');

        if (itemsEl) itemsEl.textContent = itemsCount;
        if (subEl) subEl.textContent = '₱' + subtotal.toLocaleString();
        if (timeEl) timeEl.textContent = maxTime + ' min';
        if (totalEl) totalEl.textContent = '₱' + subtotal.toLocaleString();
    };

    // ----- Init Cart Page -----
    document.addEventListener('DOMContentLoaded', function() {
        if (document.getElementById('cartItemsContainer')) {
            renderCart();
        }

        // If on checkout page, update summary
        if (document.getElementById('checkoutItems')) {
            window.updateCheckoutSummaryUI();
        }

        // Proceed to checkout
        const proceedBtn = document.getElementById('proceedCheckout');
        if (proceedBtn) {
            proceedBtn.addEventListener('click', function(e) {
                loadCart();
                if (cart.length === 0) {
                    e.preventDefault();
                    window.showToast('Your cart is empty!', 'fa-exclamation-circle');
                }
            });
        }
    });

    // Expose
    window.loadCart = loadCart;
    window.saveCart = saveCart;
    window.renderCart = renderCart;
    window.updateQuantity = updateQuantity;
    window.removeFromCart = removeFromCart;

})();