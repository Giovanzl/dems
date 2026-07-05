// ================================================================
// FILE: app.js
// PURPOSE: Global logic – Navbar, Back to Top, Floating Cart
// ================================================================
(function() {
    'use strict';

    const backTop = document.getElementById('backTop');
    const floatingCart = document.getElementById('floatingCart');
    const mainNav = document.getElementById('mainNav');

    // ----- BACK TO TOP (throttled with rAF) -----
    let scrollFrame = null;
    window.addEventListener('scroll', function() {
        if (scrollFrame) return;
        scrollFrame = requestAnimationFrame(function() {
            const y = window.scrollY;
            backTop?.classList.toggle('visible', y > 400);
            if (mainNav) {
                mainNav.classList.toggle('scrolled', y > 20);
            }
            scrollFrame = null;
        });
    }, { passive: true });

    backTop?.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ----- FLOATING CART -----
    floatingCart?.addEventListener('click', function() {
        window.location.href = 'cart.html';
    });

    // ----- SMOOTH PAGE TRANSITIONS -----
    document.querySelectorAll('a').forEach(link => {
        if (link.hostname === window.location.hostname &&
            link.pathname !== window.location.pathname &&
            !link.href.includes('#')) {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href && !href.startsWith('javascript:')) {
                    e.preventDefault();
                    document.body.style.opacity = '0.6';
                    document.body.style.transition = 'opacity 0.2s ease';
                    setTimeout(() => {
                        window.location.href = href;
                    }, 200);
                }
            });
        }
    });
    document.body.style.opacity = '1';

    // ----- FAVORITE BUTTON -----
    document.addEventListener('click', function(e) {
        const fav = e.target.closest('.fav-btn');
        if (fav) {
            const icon = fav.querySelector('i');
            if (icon) {
                icon.classList.toggle('far');
                icon.classList.toggle('fas');
                fav.classList.toggle('liked');
                if (fav.classList.contains('liked')) {
                    window.showToast('Added to favorites ♥', 'fa-heart');
                }
            }
        }
    });

})();