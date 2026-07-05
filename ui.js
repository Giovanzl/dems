// ================================================================
// FILE: ui.js
// PURPOSE: UI Helpers – Toast, Ripple, Badge, Particles, Scroll Reveal, Quantity Controls
// NOTE: NO 3D tilt – mouse movement does NOT affect any elements.
// ================================================================
(function() {
    'use strict';

    // ----- TOAST -----
    let toastTimer = null;
    window.showToast = function(message, icon = 'fa-check-circle') {
        const toast = document.getElementById('globalToast');
        const msg = document.getElementById('toastMessage');
        if (!toast || !msg) return;
        if (toastTimer) clearTimeout(toastTimer);
        msg.textContent = message;
        const iconEl = toast.querySelector('i');
        if (iconEl) iconEl.className = 'fas ' + icon;
        toast.classList.add('show');
        toastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 2600);
    };

    // ----- RIPPLE (GPU-accelerated) -----
    window.createRipple = function(e, el) {
        const rect = el.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        const size = Math.max(rect.width, rect.height) * 1.2;
        ripple.style.width = ripple.style.height = size + 'px';
        const x = (e.clientX || e.pageX || 0) - rect.left - size / 2;
        const y = (e.clientY || e.pageY || 0) - rect.top - size / 2;
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        el.appendChild(ripple);
        setTimeout(() => {
            if (ripple.parentNode) ripple.remove();
        }, 800);
    };

    // Auto-ripple on buttons
    document.addEventListener('click', function(e) {
        const btn = e.target.closest('.btn-premium, .btn-sunset, .btn-outline-premium');
        if (btn) {
            window.createRipple(e, btn);
        }
    });

    // ----- CART BADGE -----
    window.updateCartBadge = function(count) {
        const badge = document.getElementById('cartBadge');
        if (badge) badge.textContent = count;
    };
    window.getCartCount = function() {
        try {
            const data = JSON.parse(localStorage.getItem('spacebar_cart') || '[]');
            return data.reduce((sum, item) => sum + (item.quantity || 1), 0);
        } catch { return 0; }
    };
    document.addEventListener('DOMContentLoaded', function() {
        const count = window.getCartCount ? window.getCartCount() : 0;
        window.updateCartBadge(count);
    });
    window.addEventListener('cartUpdated', function() {
        const count = window.getCartCount ? window.getCartCount() : 0;
        window.updateCartBadge(count);
    });

    // ----- MODAL QUANTITY CONTROLS (FIXED) -----
    document.addEventListener('click', function(e) {
        // Check if clicked element is a quantity button (plus or minus)
        const target = e.target.closest('.qty-btn');
        if (!target) return;
        
        // Find the quantity display element
        const parent = target.closest('.d-flex.align-items-center.gap-3');
        if (!parent) return;
        
        const qtyDisplay = parent.querySelector('.qty-value');
        if (!qtyDisplay) return;
        
        // Get current value
        let val = parseInt(qtyDisplay.textContent, 10) || 1;
        
        // Update value based on button type
        if (target.classList.contains('qty-minus') && val > 1) {
            val--;
        } else if (target.classList.contains('qty-plus')) {
            val++;
        }
        
        // Update display
        qtyDisplay.textContent = val;
    });

    // ----- CSS PARTICLES (lightweight) -----
    function createParticles() {
        const container = document.querySelector('.particles-container');
        if (!container) return;
        const count = 20;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            const size = Math.random() * 5 + 2;
            p.style.width = size + 'px';
            p.style.height = size + 'px';
            p.style.left = Math.random() * 100 + '%';
            p.style.top = (Math.random() * 100 + 10) + '%';
            p.style.animationDuration = (Math.random() * 20 + 18) + 's';
            p.style.animationDelay = (Math.random() * 15) + 's';
            p.style.opacity = Math.random() * 0.25 + 0.05;
            container.appendChild(p);
        }
    }

    // ----- SCROLL REVEAL (IntersectionObserver) -----
    function initScrollReveal() {
        const reveals = document.querySelectorAll('.reveal');
        if (reveals.length === 0) return;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
        reveals.forEach(el => observer.observe(el));
    }

    // ----- INIT -----
    document.addEventListener('DOMContentLoaded', function() {
        createParticles();
        initScrollReveal();
    });

    window.initScrollReveal = initScrollReveal;

})();