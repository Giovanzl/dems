// ============================================================
// Menu Page Logic
// ============================================================
(function() {
    'use strict';

    // ----- Sample Food Data -----
    const foodItems = [
        { id: 1, name: 'Spacebar Burger', desc: 'Double beef · Truffle fries', price: 890, time: 15, category: 'lunch', img: 'https://picsum.photos/id/292/400/300', available: true },
        { id: 2, name: 'Tropical Pizza', desc: 'Hawaiian · BBQ chicken', price: 750, time: 20, category: 'lunch', img: 'https://picsum.photos/id/89/400/300', available: true },
        { id: 3, name: 'Lobster Pasta', desc: 'Creamy truffle · Caviar', price: 1450, time: 25, category: 'dinner', img: 'https://picsum.photos/id/431/400/300', available: true },
        { id: 4, name: 'Mango Paradise', desc: 'Sticky rice · Coconut cream', price: 390, time: 10, category: 'desserts', img: 'https://picsum.photos/id/429/400/300', available: true },
        { id: 5, name: 'Sunrise Breakfast', desc: 'Eggs, bacon, toast, fresh fruit', price: 520, time: 15, category: 'breakfast', img: 'https://picsum.photos/id/292/400/300', available: true },
        { id: 6, name: 'Seafood Platter', desc: 'Fresh catch · Coconut rice', price: 1250, time: 30, category: 'seafood', img: 'https://picsum.photos/id/1040/400/300', available: true },
        { id: 7, name: 'Truffle Fries', desc: 'Parmesan · Garlic aioli', price: 320, time: 10, category: 'snacks', img: 'https://picsum.photos/id/89/400/300', available: false },
        { id: 8, name: 'Iced Caramel Macchiato', desc: 'Espresso · Caramel · Milk', price: 220, time: 5, category: 'coffee', img: 'https://picsum.photos/id/431/400/300', available: true },
    ];

    // ----- Render Food Cards -----
    function renderMenu(items) {
        const grid = document.getElementById('menuGrid');
        const skeleton = document.getElementById('skeletonLoader');
        if (!grid) return;
        if (skeleton) skeleton.style.display = 'none';

        grid.innerHTML = '';
        if (items.length === 0) {
            grid.innerHTML = `<div class="col-12 text-center py-5"><p class="text-muted">No dishes found.</p></div>`;
            return;
        }

        items.forEach(item => {
            const col = document.createElement('div');
            col.className = 'col-sm-6 col-lg-3 fade-up';
            const availBadge = item.available ? '' :
                `<div class="outstock-overlay"><i class="fas fa-ban"></i> Out of Stock</div>`;
            col.innerHTML = `
                <div class="food-card" data-id="${item.id}">
                    <img src="${item.img}" alt="${item.name}" class="food-img" loading="lazy" />
                    <div class="food-body">
                        <h5 class="food-name">${item.name}</h5>
                        <p class="food-desc">${item.desc}</p>
                        <div class="d-flex justify-content-between align-items-center mt-2">
                            <span class="food-price">₱${item.price}</span>
                            <span class="food-time"><i class="far fa-clock"></i> ${item.time} min</span>
                        </div>
                    </div>
                    <button class="fav-btn" aria-label="Favorite"><i class="far fa-heart"></i></button>
                    ${availBadge}
                </div>
            `;
            grid.appendChild(col);
        });

        // Re-bind food card click for modal
        bindFoodCardClicks();
    }

    // ----- Bind Food Card Clicks to Modal -----
    function bindFoodCardClicks() {
        document.querySelectorAll('.food-card').forEach(card => {
            card.addEventListener('click', function(e) {
                if (e.target.closest('.fav-btn')) return;
                const id = parseInt(this.dataset.id);
                const item = foodItems.find(f => f.id === id);
                if (!item) return;

                // Populate modal
                document.getElementById('modalFoodName').textContent = item.name;
                document.getElementById('modalFoodImg').src = item.img;
                document.getElementById('modalFoodDesc').textContent = item.desc;
                document.getElementById('modalFoodPrice').textContent = '₱' + item.price;
                document.getElementById('modalFoodTime').textContent = item.time;
                const avail = document.getElementById('modalFoodAvail');
                if (item.available) {
                    avail.textContent = 'Available';
                    avail.className = 'badge bg-success text-white';
                } else {
                    avail.textContent = 'Out of Stock';
                    avail.className = 'badge bg-danger text-white';
                }
                document.getElementById('modalFoodIngredients').textContent =
                    'Fresh local produce, premium ingredients, house special spices.';
                document.querySelector('#foodDetailModal .qty-value').textContent = '1';
                document.querySelector('.modal-add-btn').setAttribute('data-name', item.name);
                document.querySelector('.modal-add-btn').setAttribute('data-id', item.id);
                document.querySelector('.modal-add-btn').setAttribute('data-price', item.price);
                document.querySelector('.modal-add-btn').setAttribute('data-img', item.img);

                const modal = new bootstrap.Modal(document.getElementById('foodDetailModal'));
                modal.show();
            });
        });
    }

    // ----- Filter by Category -----
    function filterCategory(cat) {
        const pills = document.querySelectorAll('.category-pill');
        pills.forEach(p => p.classList.remove('active'));
        const active = document.querySelector(`.category-pill[data-cat="${cat}"]`);
        if (active) active.classList.add('active');

        let filtered = foodItems;
        if (cat !== 'all') {
            filtered = foodItems.filter(item => item.category === cat);
        }
        renderMenu(filtered);
    }

    // ----- Search -----
    function searchMenu(query) {
        const q = query.toLowerCase().trim();
        const filtered = foodItems.filter(item =>
            item.name.toLowerCase().includes(q) ||
            item.desc.toLowerCase().includes(q)
        );
        renderMenu(filtered);
        document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
    }

    // ----- Render Best Sellers on Homepage -----
    function renderBestSellers() {
        const grid = document.getElementById('bestsellersGrid');
        if (!grid) return;
        const bestsellers = foodItems.slice(0, 4);
        grid.innerHTML = '';
        bestsellers.forEach((item, index) => {
            const col = document.createElement('div');
            col.className = `col-sm-6 col-lg-3 fade-up${index > 0 ? ' fade-up-d' + index : ''}`;
            col.innerHTML = `
                <div class="food-card" data-id="${item.id}">
                    <img src="${item.img}" alt="${item.name}" class="food-img" loading="lazy" />
                    <div class="food-body">
                        <h5 class="food-name">${item.name}</h5>
                        <p class="food-desc">${item.desc}</p>
                        <div class="d-flex justify-content-between align-items-center mt-2">
                            <span class="food-price">₱${item.price}</span>
                            <span class="food-time"><i class="far fa-clock"></i> ${item.time} min</span>
                        </div>
                    </div>
                    <button class="fav-btn" aria-label="Favorite"><i class="far fa-heart"></i></button>
                </div>
            `;
            grid.appendChild(col);
        });
        bindFoodCardClicks();
    }

    // ----- Modal "Add to Cart" -----
    document.addEventListener('click', function(e) {
        const btn = e.target.closest('.modal-add-btn');
        if (btn) {
            const name = btn.getAttribute('data-name') || 'Item';
            const id = parseInt(btn.getAttribute('data-id')) || 0;
            const price = parseInt(btn.getAttribute('data-price')) || 0;
            const img = btn.getAttribute('data-img') || '';
            const qtyEl = document.querySelector('#foodDetailModal .qty-value');
            const qty = qtyEl ? parseInt(qtyEl.textContent) || 1 : 1;

            if (id && price) {
                window.addToCart && window.addToCart(id, name, price, img, qty);
            } else {
                window.showToast(name + ' added!', 'fa-check-circle');
                const badge = document.getElementById('cartBadge');
                if (badge) {
                    let current = parseInt(badge.textContent) || 0;
                    badge.textContent = current + qty;
                }
            }
        }
    });

    // ----- Init Menu Page -----
    document.addEventListener('DOMContentLoaded', function() {
        const grid = document.getElementById('menuGrid');
        const skeleton = document.getElementById('skeletonLoader');

        // Render best sellers on homepage
        renderBestSellers();

        if (!grid) return; // not menu page

        // Get category from URL
        const params = new URLSearchParams(window.location.search);
        const cat = params.get('cat') || 'all';
        filterCategory(cat);

        // Category pill clicks
        document.querySelectorAll('.category-pill').forEach(pill => {
            pill.addEventListener('click', function() {
                const cat = this.dataset.cat;
                filterCategory(cat);
                const url = new URL(window.location);
                url.searchParams.set('cat', cat);
                window.history.pushState({}, '', url);
            });
        });

        // Search
        const searchInput = document.getElementById('menuSearch');
        const searchBtn = document.getElementById('searchBtn');
        if (searchBtn) {
            searchBtn.addEventListener('click', function() {
                searchMenu(searchInput.value);
            });
            searchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') searchMenu(this.value);
            });
        }

        // Hide skeleton after load
        setTimeout(() => {
            if (skeleton) skeleton.style.display = 'none';
        }, 800);
    });

    // Expose
    window.menuData = foodItems;
    window.filterCategory = filterCategory;
    window.searchMenu = searchMenu;
    window.renderBestSellers = renderBestSellers;

})();