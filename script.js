const productsDB = {
    'basic': {
        id: 'basic',
        name: 'Steel Pot Basic',
        price: 1500,
        oldPrice: 1800,
        image: 'https://i.pinimg.com/1200x/72/47/00/7247007368e7a47eb88eaa29b6918d76.jpg',
        category: 'steel',
        specs: {
            material: 'Standard Steel',
            durability: 'Medium',
            warranty: '6 Months',
            heatResistance: '200°C',
            dishwasherSafe: false,
            rating: 3.5,
            capacity: '3 Liters',
            weight: '1.2 KG'
        },
        description: 'Good for temporary usage. Budget-friendly but limited features and shorter warranty. Perfect for students or temporary setups.'
    },
    'premium': {
        id: 'premium',
        name: 'Steel Pot Premium',
        price: 2500,
        oldPrice: 3200,
        image: 'https://i.pinimg.com/1200x/49/f7/52/49f7522277ce595035e62eb8dfb9e378.jpg',
        category: 'steel',
        specs: {
            material: '304 Stainless Steel',
            durability: 'High',
            warranty: '2 Years',
            heatResistance: '300°C',
            dishwasherSafe: true,
            rating: 4.8,
            capacity: '5 Liters',
            weight: '1.5 KG'
        },
        description: 'Best value for money. Superior build, 2-year warranty, and excellent customer satisfaction. A must-have for every modern kitchen.'
    },
    'frying-pan': {
        id: 'frying-pan',
        name: 'Premium Frying Pan',
        price: 1800,
        oldPrice: 2250,
        image: 'https://i.pinimg.com/1200x/d0/75/68/d07568ba7a34678c1d55f12383cc5931.jpg',
        category: 'kitchen',
        specs: {
            material: 'Non-Stick Coated',
            durability: 'High',
            warranty: '1 Year',
            heatResistance: '250°C',
            dishwasherSafe: true,
            rating: 4.5,
            capacity: '28cm Diameter',
            weight: '0.8 KG'
        },
        description: 'Premium non-stick coating with ergonomic handle design. Perfect for everyday cooking with minimal oil usage.'
    },
    'dinner-set': {
        id: 'dinner-set',
        name: 'Luxury Dinner Set',
        price: 5000,
        oldPrice: 5900,
        image: 'https://i.pinimg.com/1200x/e6/fc/22/e6fc2276e816ab757e258e35cccd83fa.jpg',
        category: 'dining',
        specs: {
            material: 'Porcelain',
            durability: 'High',
            warranty: '2 Years',
            heatResistance: '150°C',
            dishwasherSafe: true,
            rating: 4.9,
            capacity: '24 Pieces',
            weight: '4.5 KG'
        },
        description: '24-piece luxury porcelain dinner set for elegant dining. Perfect for special occasions and gifting.'
    },
    'pressure-cooker': {
        id: 'pressure-cooker',
        name: 'Pressure Cooker 5L',
        price: 3200,
        oldPrice: 4600,
        image: 'https://i.pinimg.com/1200x/02/34/19/023419c15ce08ef31e3d9046493ce7a4.jpg',
        category: 'kitchen',
        specs: {
            material: 'Aluminum',
            durability: 'Very High',
            warranty: '3 Years',
            heatResistance: '350°C',
            dishwasherSafe: false,
            rating: 4.7,
            capacity: '5 Liters',
            weight: '2.1 KG'
        },
        description: 'ISI certified 5L pressure cooker with safety features. Saves 70% cooking time and energy.'
    },
    'kettle': {
        id: 'kettle',
        name: 'Steel Kettle',
        price: 1200,
        oldPrice: 1500,
        image: 'https://i.pinimg.com/1200x/68/65/c4/6865c45cdc708161cbd372e240db83af.jpg',
        category: 'kitchen',
        specs: {
            material: 'Stainless Steel',
            durability: 'Medium',
            warranty: '1 Year',
            heatResistance: '200°C',
            dishwasherSafe: true,
            rating: 4.2,
            capacity: '2 Liters',
            weight: '0.6 KG'
        },
        description: '2L stainless steel kettle with whistle feature. Compatible with all stovetops including induction.'
    },
    'serving-tray': {
        id: 'serving-tray',
        name: 'Wooden Serving Tray',
        price: 900,
        oldPrice: 1100,
        image: 'https://i.pinimg.com/1200x/f0/20/33/f02033748378dc4dc79d1255e4d0cbe6.jp',
        category: 'dining',
        specs: {
            material: 'Sheesham Wood',
            durability: 'High',
            warranty: '2 Years',
            heatResistance: 'N/A',
            dishwasherSafe: false,
            rating: 4.4,
            capacity: '16 inch Diameter',
            weight: '0.9 KG'
        },
        description: 'Handcrafted round wooden tray, 16 inch diameter. Food-safe finish and elegant grain patterns.'
    },
    'glass-set': {
        id: 'glass-set',
        name: 'Crystal Glass Set',
        price: 2200,
        oldPrice: 2800,
        image: 'https://i.pinimg.com/1200x/de/08/b6/de08b6f1be5a55e214ba81e2eb60c577.jpg',
        category: 'dining',
        specs: {
            material: 'Crystal Glass',
            durability: 'Medium',
            warranty: '1 Year',
            heatResistance: '60°C',
            dishwasherSafe: true,
            rating: 4.6,
            capacity: 'Set of 6',
            weight: '1.2 KG'
        },
        description: 'Set of 6 crystal glasses for special occasions. Lead-free and dishwasher safe.'
    }
};

// ===== SHOPPING CART =====
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('shineCart')) || [];
        this.init();
    }

    init() {
        this.updateCartCount();
        this.renderCartItems();
    }

    addItem(productId, quantity = 1) {
        const product = productsDB[productId];
        if (!product) return;

        const existingItem = this.items.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                id: productId,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }

        this.saveCart();
        this.updateCartCount();
        this.renderCartItems();
        showToast('Added to Cart', `${product.name} added successfully!`, 'success');
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
        this.renderCartItems();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
                this.renderCartItems();
                this.updateCartCount();
            }
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    saveCart() {
        localStorage.setItem('shineCart', JSON.stringify(this.items));
    }

    updateCartCount() {
        const count = this.getCount();
        const cartCountEl = document.querySelector('.cart-count');
        if (cartCountEl) {
            cartCountEl.textContent = count;
            cartCountEl.style.display = count > 0 ? 'flex' : 'none';
        }
    }

    renderCartItems() {
        const cartItemsContainer = document.querySelector('.cart-items');
        if (!cartItemsContainer) return;

        if (this.items.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="cart-empty">
                    <i class="fas fa-shopping-basket" style="font-size:4rem;margin-bottom:20px;opacity:0.3;color:var(--text-muted);"></i>
                    <h4>Your cart is empty</h4>
                    <p>Add some products to get started!</p>
                </div>
            `;
        } else {
            cartItemsContainer.innerHTML = this.items.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">Rs. ${item.price.toLocaleString()}</div>
                        <div class="cart-item-qty">
                            <button class="qty-btn" onclick="cart.updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="cart.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <div class="cart-item-remove" onclick="cart.removeItem('${item.id}')">
                        <i class="fas fa-trash-alt"></i>
                    </div>
                </div>
            `).join('');
        }

        const totalEl = document.querySelector('.cart-total span:last-child');
        if (totalEl) {
            totalEl.textContent = `Rs. ${this.getTotal().toLocaleString()}`;
        }
    }
}

const cart = new ShoppingCart();

// ===== TOAST NOTIFICATIONS =====
function showToast(title, message, type = 'success') {
    const container = document.querySelector('.toast-container') || createToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-check' : type === 'error' ? 'fa-times' : 'fa-exclamation';
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas ${icon}"></i>
        </div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
    `;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('toast-out');
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
}

// ===== CART SIDEBAR TOGGLE =====
function toggleCart() {
    const sidebar = document.querySelector('.cart-sidebar');
    const overlay = document.querySelector('.cart-overlay');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
}

// ===== ADD TO CART =====
function addToCart(productId, event) {
    if (event) {
        event.stopPropagation();
        const btn = event.currentTarget;
        btn.classList.add('added');
        btn.innerHTML = '<i class="fas fa-check"></i>';
        setTimeout(() => {
            btn.classList.remove('added');
            btn.innerHTML = '<i class="fas fa-shopping-cart"></i>';
        }, 1500);
    }
    cart.addItem(productId);
}

// ===== PRODUCT DETAIL MODAL =====
function openProductModal(productId) {
    const product = productsDB[productId];
    if (!product) return;

    const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
    
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'product-modal-overlay';
    modalOverlay.id = 'productModal';
    
    const dishwasherIcon = product.specs.dishwasherSafe ? 'fa-check-circle text-success' : 'fa-times-circle text-danger';
    const dishwasherText = product.specs.dishwasherSafe ? 'Yes' : 'No';
    const stars = '⭐'.repeat(Math.floor(product.specs.rating));
    
    modalOverlay.innerHTML = `
        <div class="product-modal">
            <button class="modal-close" onclick="closeProductModal()"><i class="fas fa-times"></i></button>
            <div class="modal-img-section">
                <img src="${product.image}" alt="${product.name}">
                ${discount > 0 ? `<span class="discount-badge" style="top:20px;left:20px;right:auto;">-${discount}%</span>` : ''}
            </div>
            <div class="modal-body-section">
                <div class="modal-badge">
                    <i class="fas fa-award"></i> ${product.category.toUpperCase()} COLLECTION
                </div>
                <h2 class="modal-title">${product.name}</h2>
                <div class="modal-price-row">
                    <span class="modal-price">Rs. ${product.price.toLocaleString()}</span>
                    ${product.oldPrice ? `<span class="modal-old-price">Rs. ${product.oldPrice.toLocaleString()}</span>` : ''}
                    ${discount > 0 ? `<span class="modal-discount">Save ${discount}%</span>` : ''}
                    <span class="badge bg-success rounded-pill px-3 py-2">In Stock</span>
                </div>
                <p class="modal-description">${product.description}</p>
                
                <h5 class="fw-bold mb-3"><i class="fas fa-sliders-h me-2" style="color:var(--primary)"></i>Specifications</h5>
                <div class="specs-grid">
                    <div class="spec-item">
                        <div class="spec-item-icon"><i class="fas fa-cube"></i></div>
                        <div class="spec-item-label">Material</div>
                        <div class="spec-item-value">${product.specs.material}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-item-icon"><i class="fas fa-shield-alt"></i></div>
                        <div class="spec-item-label">Durability</div>
                        <div class="spec-item-value">${product.specs.durability}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-item-icon"><i class="fas fa-certificate"></i></div>
                        <div class="spec-item-label">Warranty</div>
                        <div class="spec-item-value">${product.specs.warranty}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-item-icon"><i class="fas fa-fire"></i></div>
                        <div class="spec-item-label">Heat Resistance</div>
                        <div class="spec-item-value">${product.specs.heatResistance}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-item-icon"><i class="fas fa-balance-scale"></i></div>
                        <div class="spec-item-label">Capacity</div>
                        <div class="spec-item-value">${product.specs.capacity}</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-item-icon"><i class="fas fa-weight-hanging"></i></div>
                        <div class="spec-item-label">Weight</div>
                        <div class="spec-item-value">${product.specs.weight}</div>
                    </div>
                </div>
                
                <div class="d-flex flex-wrap gap-2 mb-4">
                    <span class="badge bg-light text-dark border px-3 py-2 rounded-pill">
                        <i class="fas fa-fire text-danger me-1"></i> Heat Resistant
                    </span>
                    <span class="badge bg-light text-dark border px-3 py-2 rounded-pill">
                        <i class="fas fa-shield-alt me-1" style="color:var(--primary)"></i> ${product.specs.durability}
                    </span>
                    <span class="badge bg-light text-dark border px-3 py-2 rounded-pill">
                        <i class="fas fa-sink text-info me-1"></i> Dishwasher: ${dishwasherText}
                    </span>
                    <span class="badge bg-light text-dark border px-3 py-2 rounded-pill">
                        <i class="fas fa-star text-warning me-1"></i> ${stars} ${product.specs.rating}
                    </span>
                </div>
                
                <div class="modal-actions">
                    <button class="shimmer-btn" onclick="addToCart('${product.id}'); closeProductModal();">
                        <i class="fas fa-shopping-cart me-2"></i>Add to Cart
                    </button>
                    <a href="comparison.html" class="btn-outline-warm" style="border-color:var(--primary);color:var(--primary);margin-left:0;" onclick="closeProductModal()">
                        <i class="fas fa-code-compare me-2"></i>Compare
                    </a>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modalOverlay);
    document.body.style.overflow = 'hidden';
    
    requestAnimationFrame(() => {
        modalOverlay.classList.add('open');
    });
    
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeProductModal();
    });
    
    document.addEventListener('keydown', handleModalEscape);
}

function handleModalEscape(e) {
    if (e.key === 'Escape') closeProductModal();
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('open');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
            document.removeEventListener('keydown', handleModalEscape);
        }, 400);
    }
}

// ===== CATEGORY FILTERING =====
function filterCategory(category) {
    document.querySelectorAll('.cat-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.category === category || (category === 'all' && tab.dataset.category === 'all')) {
            tab.classList.add('active');
        }
    });
    
    const categoryCards = document.getElementById('categoryCards');
    if (categoryCards) {
        categoryCards.style.display = category === 'all' ? 'flex' : 'none';
    }
    
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        const cardCategory = card.dataset.category;
        const col = card.closest('.col-md-6, .col-lg-4, .col-lg-3');
        if (category === 'all' || cardCategory === category) {
            card.style.display = '';
            if (col) col.classList.remove('d-none');
        } else {
            if (col) col.classList.add('d-none');
        }
    });
}

// ===== COMPARISON SYSTEM =====
function runComparison() {
    const product1 = document.getElementById('compare1')?.value;
    const product2 = document.getElementById('compare2')?.value;
    
    if (!product1 || !product2) {
        showToast('Error', 'Please select both products to compare', 'error');
        return;
    }
    if (product1 === product2) {
        showToast('Error', 'Please select two different products', 'error');
        return;
    }

    const p1 = productsDB[product1];
    const p2 = productsDB[product2];
    const resultContainer = document.getElementById('compareResult');
    
    if (!resultContainer || !p1 || !p2) return;

    const specBars = {
        material: { p1: p1.specs.material === '304 Stainless Steel' ? 95 : 40, p2: p2.specs.material === '304 Stainless Steel' ? 95 : 40 },
        durability: { p1: p1.specs.durability === 'High' || p1.specs.durability === 'Very High' ? 95 : 50, p2: p2.specs.durability === 'High' || p2.specs.durability === 'Very High' ? 95 : 50 },
        warranty: { p1: p1.specs.warranty.includes('2') || p1.specs.warranty.includes('3') ? 100 : 25, p2: p2.specs.warranty.includes('2') || p2.specs.warranty.includes('3') ? 100 : 25 },
        heatResistance: { p1: parseInt(p1.specs.heatResistance) || 60, p2: parseInt(p2.specs.heatResistance) || 60 }
    };

    const p1Winner = p1.specs.rating > p2.specs.rating;
    const p2Winner = p2.specs.rating > p1.specs.rating;

    resultContainer.innerHTML = `
        <div class="compare-showdown">
            <div class="compare-product-card ${p1Winner ? 'winner' : ''}">
                <div class="compare-img">
                    <img src="${p1.image}" alt="${p1.name}">
                </div>
                <div class="compare-body">
                    <h3 class="compare-title">${p1.name}</h3>
                    <div class="compare-price">Rs. ${p1.price.toLocaleString()}</div>
                    <div class="compare-specs">
                        <div class="spec-row">
                            <span class="spec-label">Material</span>
                            <span class="spec-value ${p1.specs.material === '304 Stainless Steel' ? 'text-success fw-bold' : ''}">${p1.specs.material}</span>
                        </div>
                        <div class="spec-bar-container"><div class="spec-bar-fill" style="width: ${specBars.material.p1}%"></div></div>
                        
                        <div class="spec-row">
                            <span class="spec-label">Durability</span>
                            <span class="spec-value"><span class="badge ${p1.specs.durability === 'High' || p1.specs.durability === 'Very High' ? 'bg-success' : 'bg-warning text-dark'}">${p1.specs.durability}</span></span>
                        </div>
                        <div class="spec-bar-container"><div class="spec-bar-fill" style="width: ${specBars.durability.p1}%"></div></div>
                        
                        <div class="spec-row">
                            <span class="spec-label">Warranty</span>
                            <span class="spec-value ${p1.specs.warranty.includes('2') || p1.specs.warranty.includes('3') ? 'text-success fw-bold' : ''}">${p1.specs.warranty}</span>
                        </div>
                        <div class="spec-bar-container"><div class="spec-bar-fill" style="width: ${specBars.warranty.p1}%"></div></div>
                        
                        <div class="spec-row">
                            <span class="spec-label">Heat Resistance</span>
                            <span class="spec-value ${parseInt(p1.specs.heatResistance) > 250 ? 'text-success fw-bold' : ''}">${p1.specs.heatResistance}</span>
                        </div>
                        <div class="spec-bar-container"><div class="spec-bar-fill" style="width: ${specBars.heatResistance.p1}%"></div></div>
                        
                        <div class="spec-row">
                            <span class="spec-label">Dishwasher Safe</span>
                            <span class="spec-value ${p1.specs.dishwasherSafe ? 'text-success' : 'text-danger'}"><i class="fas ${p1.specs.dishwasherSafe ? 'fa-check-circle' : 'fa-times-circle'}"></i> ${p1.specs.dishwasherSafe ? 'Yes' : 'No'}</span>
                        </div>
                        
                        <div class="spec-row">
                            <span class="spec-label">Rating</span>
                            <span class="spec-value ${p1.specs.rating >= 4.5 ? 'text-warning' : ''}">${'⭐'.repeat(Math.floor(p1.specs.rating))} ${p1.specs.rating}</span>
                        </div>
                    </div>
                    <div class="mt-4">
                        <button class="shimmer-btn w-100" onclick="addToCart('${p1.id}')"><i class="fas fa-shopping-cart me-2"></i>Add to Cart</button>
                    </div>
                </div>
            </div>
            
            <div class="compare-vs"><div class="vs-badge">VS</div></div>
            
            <div class="compare-product-card ${p2Winner ? 'winner' : ''}">
                <div class="compare-img">
                    <img src="${p2.image}" alt="${p2.name}">
                </div>
                <div class="compare-body">
                    <h3 class="compare-title">${p2.name}</h3>
                    <div class="compare-price">Rs. ${p2.price.toLocaleString()}</div>
                    <div class="compare-specs">
                        <div class="spec-row">
                            <span class="spec-label">Material</span>
                            <span class="spec-value ${p2.specs.material === '304 Stainless Steel' ? 'text-success fw-bold' : ''}">${p2.specs.material}</span>
                        </div>
                        <div class="spec-bar-container"><div class="spec-bar-fill" style="width: ${specBars.material.p2}%"></div></div>
                        
                        <div class="spec-row">
                            <span class="spec-label">Durability</span>
                            <span class="spec-value"><span class="badge ${p2.specs.durability === 'High' || p2.specs.durability === 'Very High' ? 'bg-success' : 'bg-warning text-dark'}">${p2.specs.durability}</span></span>
                        </div>
                        <div class="spec-bar-container"><div class="spec-bar-fill" style="width: ${specBars.durability.p2}%"></div></div>
                        
                        <div class="spec-row">
                            <span class="spec-label">Warranty</span>
                            <span class="spec-value ${p2.specs.warranty.includes('2') || p2.specs.warranty.includes('3') ? 'text-success fw-bold' : ''}">${p2.specs.warranty}</span>
                        </div>
                        <div class="spec-bar-container"><div class="spec-bar-fill" style="width: ${specBars.warranty.p2}%"></div></div>
                        
                        <div class="spec-row">
                            <span class="spec-label">Heat Resistance</span>
                            <span class="spec-value ${parseInt(p2.specs.heatResistance) > 250 ? 'text-success fw-bold' : ''}">${p2.specs.heatResistance}</span>
                        </div>
                        <div class="spec-bar-container"><div class="spec-bar-fill" style="width: ${specBars.heatResistance.p2}%"></div></div>
                        
                        <div class="spec-row">
                            <span class="spec-label">Dishwasher Safe</span>
                            <span class="spec-value ${p2.specs.dishwasherSafe ? 'text-success' : 'text-danger'}"><i class="fas ${p2.specs.dishwasherSafe ? 'fa-check-circle' : 'fa-times-circle'}"></i> ${p2.specs.dishwasherSafe ? 'Yes' : 'No'}</span>
                        </div>
                        
                        <div class="spec-row">
                            <span class="spec-label">Rating</span>
                            <span class="spec-value ${p2.specs.rating >= 4.5 ? 'text-warning' : ''}">${'⭐'.repeat(Math.floor(p2.specs.rating))} ${p2.specs.rating}</span>
                        </div>
                    </div>
                    <div class="mt-4">
                        <button class="shimmer-btn w-100" onclick="addToCart('${p2.id}')"><i class="fas fa-shopping-cart me-2"></i>Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="row mt-5 g-4">
            <div class="col-md-6">
                <div class="p-4 rounded-4 border" style="background: linear-gradient(135deg, #fff5f5, #fff);">
                    <h6 class="text-danger mb-2 fw-bold"><i class="fas fa-circle-info me-2"></i>${p1.name} Verdict</h6>
                    <p class="text-muted mb-0">${p1.description}</p>
                </div>
            </div>
            <div class="col-md-6">
                <div class="p-4 rounded-4 border" style="background: linear-gradient(135deg, #f0fff4, #fff); border-color: #7A9E6E !important;">
                    <h6 class="text-success mb-2 fw-bold"><i class="fas fa-trophy me-2"></i>${p2.name} Verdict ${p2.specs.rating > p1.specs.rating ? '(Recommended)' : ''}</h6>
                    <p class="text-muted mb-0">${p2.description}</p>
                </div>
            </div>
        </div>
    `;

    setTimeout(() => {
        document.querySelectorAll('.spec-bar-fill').forEach(bar => {
            const width = bar.getAttribute('style').match(/width:\s*(\d+%)/)?.[1] || '0%';
            bar.style.width = width;
        });
    }, 100);

    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== STAR RATING =====
function initStarRating() {
    const stars = document.querySelectorAll('.star-rating i');
    const ratingInput = document.getElementById('ratingValue');
    
    stars.forEach(star => {
        star.addEventListener('click', () => {
            const rating = parseInt(star.dataset.rating);
            if (ratingInput) ratingInput.value = rating;
            stars.forEach((s, index) => {
                if (index < rating) {
                    s.classList.remove('text-muted');
                    s.classList.add('active');
                } else {
                    s.classList.add('text-muted');
                    s.classList.remove('active');
                }
            });
        });
        
        star.addEventListener('mouseenter', () => {
            const rating = parseInt(star.dataset.rating);
            stars.forEach((s, index) => {
                if (index < rating) {
                    s.style.color = '#B87333';
                } else {
                    s.style.color = '';
                }
            });
        });
    });
    
    document.querySelector('.star-rating')?.addEventListener('mouseleave', () => {
        const currentRating = parseInt(ratingInput?.value || 0);
        stars.forEach((s, index) => {
            if (index < currentRating) {
                s.classList.remove('text-muted');
                s.classList.add('active');
                s.style.color = '';
            } else {
                s.classList.add('text-muted');
                s.classList.remove('active');
                s.style.color = '';
            }
        });
    });
}

// ===== COUNTDOWN TIMER =====
function initCountdown() {
    const countdownEl = document.getElementById('countdown');
    if (!countdownEl) return;

    let hours = 23, minutes = 59, seconds = 59;
    
    setInterval(() => {
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; minutes = 59; seconds = 59; }
        
        const items = countdownEl.querySelectorAll('.countdown-number');
        if (items[0]) items[0].textContent = String(hours).padStart(2, '0');
        if (items[1]) items[1].textContent = String(minutes).padStart(2, '0');
        if (items[2]) items[2].textContent = String(seconds).padStart(2, '0');
    }, 1000);
}

// ===== ACTIVE DAY HIGHLIGHT =====
function highlightActiveDay() {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = days[new Date().getDay()];
    document.querySelectorAll('.flash-card').forEach(card => {
        if (card.dataset.day === today) {
            card.classList.add('active-day');
            const dayEl = card.querySelector('.flash-day');
            if (dayEl && !dayEl.innerHTML.includes('TODAY')) {
                dayEl.innerHTML += ' <span class="badge bg-primary ms-1">TODAY</span>';
            }
        }
    });
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    reveals.forEach(el => observer.observe(el));
}

// ===== NAVBAR SCROLL =====
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===== TILT EFFECT =====
function initTilt() {
    document.querySelectorAll('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });
}

// ===== LEAFLET MAP =====
function initMap() {
    const mapContainer = document.getElementById('map');
    if (!mapContainer || typeof L === 'undefined') return;

    const map = L.map('map').setView([31.5204, 74.3587], 12);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    const branches = [
        { name: 'Lahore Main', lat: 31.5204, lng: 74.3587, address: 'Main Market, Gulberg III', phone: '042-111-SHINE' },
        { name: 'Karachi', lat: 24.8607, lng: 67.0011, address: 'Tariq Road, PECHS', phone: '021-111-SHINE' },
        { name: 'Islamabad', lat: 33.6844, lng: 73.0479, address: 'Blue Area, Jinnah Ave', phone: '051-111-SHINE' },
        { name: 'Rawalpindi', lat: 33.5651, lng: 73.0169, address: 'Saddar, Main Bazaar', phone: '051-222-SHINE' }
    ];

    branches.forEach((branch, index) => {
        const marker = L.marker([branch.lat, branch.lng], {
            icon: L.divIcon({
                className: 'custom-marker',
                html: `<div style="background:linear-gradient(135deg,#8B5A2B,#5C3A1E);border:3px solid white;border-radius:50%;width:40px;height:40px;display:flex;align-items:center;justify-content:center;color:white;font-weight:800;box-shadow:0 4px 15px rgba(139,90,43,0.35);">${index + 1}</div>`,
                iconSize: [40, 40],
                iconAnchor: [20, 20]
            })
        }).addTo(map);

        marker.bindPopup(`
            <div style="min-width:200px;">
                <h4 style="margin:0 0 8px 0;color:#2D1F14;font-weight:800;">${branch.name}</h4>
                <p style="margin:0 0 5px 0;color:#8B7355;font-size:0.9rem;"><i class="fas fa-map-marker-alt" style="color:#8B5A2B;margin-right:8px;"></i>${branch.address}</p>
                <p style="margin:0;color:#8B5A2B;font-weight:700;font-size:0.9rem;"><i class="fas fa-phone" style="margin-right:8px;"></i>${branch.phone}</p>
            </div>
        `);
    });

    L.circle([31.5204, 74.3587], {
        color: '#8B5A2B',
        fillColor: '#8B5A2B',
        fillOpacity: 0.1,
        radius: 5000
    }).addTo(map);
}

// ===== FORM HANDLERS (LIVE VALIDATION ADDED) =====
function initForms() {
    // Helper functions for live validation
    function showFieldError(input, msg) {
        // Remove existing error
        const existing = input.parentNode.querySelector('.validation-error');
        if (existing) existing.remove();
        const err = document.createElement('span');
        err.className = 'validation-error';
        err.style.cssText = 'color:#dc3545;font-size:0.8rem;display:block;margin-top:5px;';
        err.textContent = msg;
        input.parentNode.appendChild(err);
        input.style.borderColor = '#dc3545';
    }
    function clearFieldError(input) {
        const existing = input.parentNode.querySelector('.validation-error');
        if (existing) existing.remove();
        input.style.borderColor = '';
    }
    function isValidEmail(val) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val); }
    function isValidPakPhone(val) { return /^03\d{2}-?\d{7}$/.test(val.replace(/\s/g, '')); }

    // 1. CONTACT FORM (contact.html)
    const contactForm = document.querySelector('form[onsubmit*="showToast"]');
    if (contactForm && contactForm.querySelector('textarea[placeholder*="message"]')) {
        contactForm.onsubmit = null;
        const nameF = contactForm.querySelector('input[placeholder*="name"]');
        const emailF = contactForm.querySelector('input[placeholder*="email"]');
        const phoneF = contactForm.querySelector('input[placeholder*="phone"]');
        const msgF = contactForm.querySelector('textarea[placeholder*="message"]');

        if (nameF) {
            nameF.addEventListener('input', () => {
                const v = nameF.value.trim();
                if (!v) showFieldError(nameF, 'Name is required.');
                else if (v.length < 3) showFieldError(nameF, 'Name must be at least 3 characters.');
                else if (!/^[a-zA-Z\s]+$/.test(v)) showFieldError(nameF, 'Only letters and spaces allowed.');
                else clearFieldError(nameF);
            });
        }
        if (emailF) {
            emailF.addEventListener('input', () => {
                const v = emailF.value.trim();
                if (!v) showFieldError(emailF, 'Email is required.');
                else if (!isValidEmail(v)) showFieldError(emailF, 'Enter a valid email address.');
                else clearFieldError(emailF);
            });
        }
        if (phoneF) {
            phoneF.addEventListener('input', () => {
                const v = phoneF.value.trim();
                if (v && !isValidPakPhone(v)) showFieldError(phoneF, 'Invalid phone (e.g., 03001234567).');
                else clearFieldError(phoneF);
            });
        }
        if (msgF) {
            msgF.addEventListener('input', () => {
                const v = msgF.value.trim();
                if (!v) showFieldError(msgF, 'Message is required.');
                else if (v.length < 10) showFieldError(msgF, 'Message must be at least 10 characters.');
                else clearFieldError(msgF);
            });
        }

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let valid = true;
            if (nameF) { nameF.dispatchEvent(new Event('input')); if (nameF.parentNode.querySelector('.validation-error')) valid = false; }
            if (emailF) { emailF.dispatchEvent(new Event('input')); if (emailF.parentNode.querySelector('.validation-error')) valid = false; }
            if (phoneF) { phoneF.dispatchEvent(new Event('input')); if (phoneF.parentNode.querySelector('.validation-error')) valid = false; }
            if (msgF) { msgF.dispatchEvent(new Event('input')); if (msgF.parentNode.querySelector('.validation-error')) valid = false; }
            if (valid) {
                showToast('Message Sent', 'We will get back to you within 24 hours!', 'success');
                contactForm.reset();
            }
        });
    }

    // 2. FEEDBACK FORM (feedback.html)
    const feedbackForm = document.querySelector('form'); // the one containing star rating
    if (feedbackForm && feedbackForm.querySelector('.star-rating')) {
        feedbackForm.onsubmit = null;
        const nameF = feedbackForm.querySelector('input[placeholder*="name"]');
        const emailF = feedbackForm.querySelector('input[placeholder*="email"]');
        const selectF = feedbackForm.querySelector('select');
        const msgF = feedbackForm.querySelector('textarea[placeholder*="experience"]');

        if (nameF) {
            nameF.addEventListener('input', () => {
                const v = nameF.value.trim();
                if (!v) showFieldError(nameF, 'Name is required.');
                else if (v.length < 3) showFieldError(nameF, 'Name must be at least 3 characters.');
                else if (!/^[a-zA-Z\s]+$/.test(v)) showFieldError(nameF, 'Only letters and spaces allowed.');
                else clearFieldError(nameF);
            });
        }
        if (emailF) {
            emailF.addEventListener('input', () => {
                const v = emailF.value.trim();
                if (!v) showFieldError(emailF, 'Email is required.');
                else if (!isValidEmail(v)) showFieldError(emailF, 'Enter a valid email address.');
                else clearFieldError(emailF);
            });
        }
        if (selectF) {
            selectF.addEventListener('change', () => {
                if (!selectF.value) showFieldError(selectF, 'Please select a product.');
                else clearFieldError(selectF);
            });
        }
        if (msgF) {
            msgF.addEventListener('input', () => {
                const v = msgF.value.trim();
                if (!v) showFieldError(msgF, 'Comments are required.');
                else if (v.length < 15) showFieldError(msgF, 'Comments must be at least 15 characters.');
                else clearFieldError(msgF);
            });
        }

        // Rating validation
        function validateRating() {
            const hidden = document.getElementById('ratingValue');
            if (!hidden) return true;
            const rating = parseInt(hidden.value);
            const starContainer = document.querySelector('.star-rating');
            if (!starContainer) return true;
            let err = starContainer.parentNode.querySelector('.validation-error');
            if (rating <= 0) {
                if (!err) {
                    err = document.createElement('span');
                    err.className = 'validation-error';
                    err.style.cssText = 'color:#dc3545;font-size:0.8rem;display:block;margin-top:5px;';
                    err.textContent = 'Please select a rating.';
                    starContainer.parentNode.appendChild(err);
                }
                return false;
            } else {
                if (err) err.remove();
                return true;
            }
        }

        // Clear rating error when star clicked
        document.querySelectorAll('.star-rating i').forEach(star => {
            star.addEventListener('click', () => {
                setTimeout(() => {
                    const hidden = document.getElementById('ratingValue');
                    if (hidden && parseInt(hidden.value) > 0) {
                        const sc = document.querySelector('.star-rating');
                        const err = sc.parentNode.querySelector('.validation-error');
                        if (err) err.remove();
                    }
                }, 10);
            });
        });

        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let valid = true;
            if (nameF) { nameF.dispatchEvent(new Event('input')); if (nameF.parentNode.querySelector('.validation-error')) valid = false; }
            if (emailF) { emailF.dispatchEvent(new Event('input')); if (emailF.parentNode.querySelector('.validation-error')) valid = false; }
            if (selectF) { selectF.dispatchEvent(new Event('change')); if (selectF.parentNode.querySelector('.validation-error')) valid = false; }
            if (!validateRating()) valid = false;
            if (msgF) { msgF.dispatchEvent(new Event('input')); if (msgF.parentNode.querySelector('.validation-error')) valid = false; }
            if (valid) {
                showToast('Feedback Submitted', 'Thank you for your review!', 'success');
                feedbackForm.reset();
                document.querySelectorAll('.star-rating i').forEach(s => { s.classList.add('text-muted'); s.classList.remove('active'); });
            }
        });
    }
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initScrollReveal();
    initTilt();
    initStarRating();
    initCountdown();
    highlightActiveDay();
    initMap();
    initForms();
    cart.init();
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== AI AGENT SYSTEM =====
const OWNER_PASSWORD_HASH = 'c2hpbmVvd25lcjIwMjY='; // Base64 encoded: shineowner2026

// Stock Management System
const stockDB = {
    'basic': { quantity: 45, minThreshold: 10, lastRestocked: '2026-06-01', supplier: 'SteelCraft Pakistan' },
    'premium': { quantity: 28, minThreshold: 15, lastRestocked: '2026-06-10', supplier: 'Premium Steel Co.' },
    'frying-pan': { quantity: 62, minThreshold: 20, lastRestocked: '2026-06-12', supplier: 'Cookware Plus' },
    'dinner-set': { quantity: 18, minThreshold: 10, lastRestocked: '2026-06-08', supplier: 'Porcelain Arts' },
    'pressure-cooker': { quantity: 35, minThreshold: 15, lastRestocked: '2026-06-11', supplier: 'KitchenSafe' },
    'kettle': { quantity: 50, minThreshold: 20, lastRestocked: '2026-06-10', supplier: 'SteelCraft Pakistan' },
    'serving-tray': { quantity: 22, minThreshold: 10, lastRestocked: '2026-06-05', supplier: 'WoodWorks' },
    'glass-set': { quantity: 40, minThreshold: 15, lastRestocked: '2026-06-09', supplier: 'Crystal Clear' }
};

// Order Management
let ordersDB = JSON.parse(localStorage.getItem('shineOrders')) || [];
let aiConversationHistory = JSON.parse(localStorage.getItem('aiChatHistory')) || [];

// AI Knowledge Base
const aiKnowledge = {
    greetings: ['hello', 'hi', 'hey', 'assalamualaikum', 'salam', 'good morning', 'good afternoon', 'good evening'],
    products: {
        'kitchen': ['frying-pan', 'pressure-cooker', 'kettle'],
        'dining': ['dinner-set', 'serving-tray', 'glass-set'],
        'steel': ['basic', 'premium']
    },
    faq: {
        'shipping': 'We offer free shipping on orders over Rs. 3,000. Standard delivery takes 3-5 business days within Pakistan.',
        'return': 'You can return any product within 30 days of purchase with the original receipt. Items must be unused and in original packaging.',
        'warranty': 'All products come with manufacturer warranty: Basic (6 months), Standard (1 year), Premium (2-3 years).',
        'payment': 'We accept Cash on Delivery, Bank Transfer, JazzCash, EasyPaisa, and all major Credit/Debit Cards.',
        'discount': 'Check our Discounts page for daily flash sales! Saturday has the biggest sale with up to 30% off.',
        'branch': 'We have 8 branches: Lahore (Gulberg), Karachi (Tariq Road), Islamabad (Blue Area), Rawalpindi (Saddar), Faisalabad, Multan, Peshawar, and Quetta.',
        'contact': 'Call us at 042-111-SHINE (74463) or email info@shineutensils.pk. Visit our Contact page for more details.',
        'hours': 'Our stores are open Mon-Sat: 10:00 AM - 10:00 PM, Sunday: 12:00 PM - 8:00 PM.'
    }
};

// Initialize AI Agent
function initAIAgent() {
    const savedHistory = localStorage.getItem('aiChatHistory');
    if (savedHistory) {
        aiConversationHistory = JSON.parse(savedHistory);
        const recentMessages = aiConversationHistory.slice(-10);
        if (recentMessages.length > 0 && document.getElementById('aiAgentMessages')) {
            const messagesContainer = document.getElementById('aiAgentMessages');
            messagesContainer.innerHTML = '';
            recentMessages.forEach(msg => {
                addMessageToChat(msg.role, msg.content, false);
            });
        }
    }
}

function toggleAIAgent() {
    const window = document.getElementById('aiAgentWindow');
    window.classList.toggle('open');
    if (window.classList.contains('open')) {
        document.getElementById('aiAgentInput').focus();
    }
}

function minimizeAIAgent() {
    document.getElementById('aiAgentWindow').classList.remove('open');
}

function handleAIAgentKeyPress(e) {
    if (e.key === 'Enter') {
        sendAIAgentMessage();
    }
}

function sendQuickMessage(text) {
    document.getElementById('aiAgentInput').value = text;
    sendAIAgentMessage();
}

function sendAIAgentMessage() {
    const input = document.getElementById('aiAgentInput');
    const message = input.value.trim();
    if (!message) return;
    
    // Add user message
    addMessageToChat('user', message);
    input.value = '';
    
    // Show typing
    document.getElementById('aiAgentTyping').style.display = 'flex';
    
    // Process and respond
    setTimeout(() => {
        document.getElementById('aiAgentTyping').style.display = 'none';
        const response = processAIQuery(message);
        addMessageToChat('bot', response);
    }, 800 + Math.random() * 1000);
}

function addMessageToChat(role, content, save = true) {
    const container = document.getElementById('aiAgentMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `ai-message ${role}`;
    
    const avatar = role === 'bot' 
        ? '<div class="ai-message-avatar"><i class="fas fa-robot"></i></div>'
        : '<div class="ai-message-avatar"><i class="fas fa-user"></i></div>';
    
    messageDiv.innerHTML = `
        ${avatar}
        <div class="ai-message-content">${content}</div>
    `;
    
    container.appendChild(messageDiv);
    container.scrollTop = container.scrollHeight;
    
    if (save) {
        aiConversationHistory.push({ role, content, timestamp: new Date().toISOString() });
        localStorage.setItem('aiChatHistory', JSON.stringify(aiConversationHistory.slice(-50)));
    }
}

function processAIQuery(query) {
    const lowerQuery = query.toLowerCase();
    
    const ownerKeywords = ['stock', 'inventory', 'quantity left', 'how many', 'owner', 'dashboard', 'sales report', 'revenue', 'profit', 'supplier'];
    const isOwnerQuery = ownerKeywords.some(kw => lowerQuery.includes(kw));
    
    if (isOwnerQuery) {
        return `🔒 <strong>Owner Access Required</strong><br><br>
        This information is restricted to the store owner.<br>
        Please click the <strong>lock icon</strong> in the chat header or type <strong>"owner login"</strong> to access the owner dashboard.<br><br>
        <button onclick="showOwnerModal()" style="padding:10px 20px;background:linear-gradient(135deg,var(--primary),var(--primary-dark));color:white;border:none;border-radius:12px;cursor:pointer;font-weight:700;">🔐 Owner Login</button>`;
    }
    
    if (aiKnowledge.greetings.some(g => lowerQuery.includes(g))) {
        return `👋 Hello! Welcome to <strong>Shine Utensils</strong>! I'm here to help you find the perfect kitchen and dining products. What are you looking for today?`;
    }
    
    if (lowerQuery.includes('kitchen') || lowerQuery.includes('cooking')) {
        return getCategoryResponse('kitchen', 'Kitchen Utensils');
    }
    if (lowerQuery.includes('dining') || lowerQuery.includes('plate') || lowerQuery.includes('glass')) {
        return getCategoryResponse('dining', 'Dining Utensils');
    }
    if (lowerQuery.includes('steel') || lowerQuery.includes('pot')) {
        return getCategoryResponse('steel', 'Steel Collection');
    }
    
    for (const [id, product] of Object.entries(productsDB)) {
        if (lowerQuery.includes(product.name.toLowerCase()) || lowerQuery.includes(id)) {
            return getProductResponse(product);
        }
    }
    
    for (const [topic, answer] of Object.entries(aiKnowledge.faq)) {
        if (lowerQuery.includes(topic)) {
            return answer;
        }
    }
    
    if (lowerQuery.includes('cart') || lowerQuery.includes('checkout') || lowerQuery.includes('order')) {
        const cartCount = cart.getCount();
        const cartTotal = cart.getTotal();
        if (cartCount === 0) {
            return `Your cart is empty. 🛒<br><br>Browse our <a href="products.html">products</a> or <a href="categories.html">categories</a> to add items!`;
        }
        return `You have <strong>${cartCount} item(s)</strong> in your cart with a total of <strong>Rs. ${cartTotal.toLocaleString()}</strong>.<br><br>
        <a href="#" onclick="toggleCart(); return false;">View Cart</a> | <a href="products.html">Continue Shopping</a>`;
    }
    
    if (lowerQuery.includes('compare') || lowerQuery.includes('difference') || lowerQuery.includes('vs')) {
        return `I can help you compare products! Visit our <a href="comparison.html">Compare page</a> to see side-by-side comparisons, or tell me which two products you'd like to compare.`;
    }
    
    if (lowerQuery.includes('discount') || lowerQuery.includes('sale') || lowerQuery.includes('offer') || lowerQuery.includes('deal')) {
        const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
        return `🎉 <strong>Today's Deals (${today})</strong><br><br>
        Check our <a href="discounts.html">Discounts page</a> for complete details!<br><br>
        💡 <strong>Pro tip:</strong> Saturday has the MEGA SALE with up to 30% off!`;
    }
    
    if (lowerQuery.includes('contact') || lowerQuery.includes('phone') || lowerQuery.includes('email') || lowerQuery.includes('help')) {
        return `📞 <strong>We're here to help!</strong><br><br>
        • Phone: 042-111-SHINE (74463)<br>
        • Email: info@shineutensils.pk<br>
        • Visit our <a href="contact.html">Contact page</a> for all 8 branch locations<br><br>
        Or fill out the feedback form on our <a href="feedback.html">Feedback page</a>!`;
    }
    
    return `I'm not sure I understood. Here are some things I can help with:<br><br>
    🛍️ <a href="products.html">Browse Products</a><br>
    📂 <a href="categories.html">View Categories</a><br>
    💰 <a href="discounts.html">Check Discounts</a><br>
    ⚖️ <a href="comparison.html">Compare Products</a><br>
    📞 <a href="contact.html">Contact Us</a><br><br>
    Or try asking about a specific product!`;
}

function getCategoryResponse(category, title) {
    const productIds = aiKnowledge.products[category];
    let html = `🍽️ <strong>${title}</strong><br><br>`;
    
    productIds.forEach(id => {
        const p = productsDB[id];
        html += `<div class="ai-product-card" onclick="window.location.href='products.html'">
            <img src="${p.image}" alt="${p.name}">
            <div class="ai-product-card-info">
                <h6>${p.name}</h6>
                <span class="price">Rs. ${p.price.toLocaleString()}</span>
                ${p.oldPrice ? `<span style="text-decoration:line-through;color:#999;font-size:0.8rem;">Rs. ${p.oldPrice.toLocaleString()}</span>` : ''}
            </div>
        </div>`;
    });
    
    html += `<br><a href="categories.html#${category}" style="font-weight:700;">View All ${title} →</a>`;
    return html;
}

function getProductResponse(product) {
    const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
    
    return `📦 <strong>${product.name}</strong><br><br>
    <img src="${product.image}" style="width:100%;border-radius:12px;margin-bottom:10px;" alt="${product.name}"><br>
    💰 <strong>Price:</strong> Rs. ${product.price.toLocaleString()}
    ${product.oldPrice ? `<span style="text-decoration:line-through;color:#999;">Rs. ${product.oldPrice.toLocaleString()}</span> <span style="color:var(--success);font-weight:700;">Save ${discount}%</span>` : ''}<br>
    🏷️ <strong>Category:</strong> ${product.category}<br>
    ⭐ <strong>Rating:</strong> ${product.specs.rating}/5<br>
    🛡️ <strong>Warranty:</strong> ${product.specs.warranty}<br><br>
    ${product.description}<br><br>
    <button onclick="addToCart('${product.id}'); showToast('Added to Cart', '${product.name} added!', 'success');" style="padding:10px 20px;background:linear-gradient(135deg,var(--primary),var(--primary-dark));color:white;border:none;border-radius:12px;cursor:pointer;font-weight:700;margin-right:10px;">
        <i class="fas fa-shopping-cart"></i> Add to Cart
    </button>
    <button onclick="window.location.href='comparison.html'" style="padding:10px 20px;background:white;color:var(--primary);border:2px solid var(--primary);border-radius:12px;cursor:pointer;font-weight:700;">
        <i class="fas fa-code-compare"></i> Compare
    </button>`;
}

// ===== OWNER FUNCTIONS =====
function showOwnerModal() {
    document.getElementById('aiOwnerModal').classList.add('open');
    document.getElementById('aiOwnerPassword').focus();
}

function closeOwnerModal() {
    document.getElementById('aiOwnerModal').classList.remove('open');
    document.getElementById('aiOwnerPassword').value = '';
    document.getElementById('aiOwnerError').textContent = '';
}

function handleOwnerKeyPress(e) {
    if (e.key === 'Enter') verifyOwnerPassword();
}

function verifyOwnerPassword() {
    const input = document.getElementById('aiOwnerPassword').value;
    const encoded = btoa(input);
    
    if (encoded === OWNER_PASSWORD_HASH) {
        closeOwnerModal();
        showOwnerDashboard();
        localStorage.setItem('aiOwnerSession', Date.now().toString());
    } else {
        document.getElementById('aiOwnerError').textContent = '❌ Incorrect password. Access denied.';
        setTimeout(() => {
            document.getElementById('aiOwnerError').textContent = '';
        }, 3000);
    }
}

function showOwnerDashboard() {
    const dashboard = document.getElementById('aiOwnerDashboard');
    const content = document.getElementById('aiOwnerDashContent');
    
    const totalOrders = ordersDB.length;
    const totalRevenue = ordersDB.reduce((sum, o) => sum + o.total, 0);
    const lowStock = Object.entries(stockDB).filter(([_, s]) => s.quantity <= s.minThreshold);
    
    content.innerHTML = `
        <div class="ai-stat-card">
            <h6>Total Orders</h6>
            <div class="stat-value">${totalOrders}</div>
        </div>
        <div class="ai-stat-card">
            <h6>Total Revenue</h6>
            <div class="stat-value">Rs. ${totalRevenue.toLocaleString()}</div>
        </div>
        <div class="ai-stat-card">
            <h6>Low Stock Alerts</h6>
            <div class="stat-value" style="color:${lowStock.length > 0 ? 'var(--danger)' : 'var(--success)'}">${lowStock.length}</div>
        </div>
        
        <h5 style="margin:20px 0 15px;font-weight:700;"><i class="fas fa-boxes me-2"></i>Stock Inventory</h5>
        <table class="ai-stock-table">
            <thead>
                <tr>
                    <th>Product</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Supplier</th>
                </tr>
            </thead>
            <tbody>
                ${Object.entries(stockDB).map(([id, stock]) => {
                    const product = productsDB[id];
                    const status = stock.quantity <= stock.minThreshold ? 'low' : stock.quantity <= stock.minThreshold * 2 ? 'medium' : 'high';
                    const statusText = status === 'low' ? 'LOW' : status === 'medium' ? 'MED' : 'OK';
                    return `<tr>
                        <td>${product ? product.name : id}</td>
                        <td>${stock.quantity}</td>
                        <td class="stock-${status}">${statusText}</td>
                        <td>${stock.supplier}</td>
                    </tr>`;
                }).join('')}
            </tbody>
        </table>
        
        ${lowStock.length > 0 ? `
        <div style="background:linear-gradient(135deg,#fff5f5,#fff);border:1px solid var(--danger);border-radius:16px;padding:20px;margin-top:20px;">
            <h6 style="color:var(--danger);font-weight:700;margin-bottom:10px;"><i class="fas fa-exclamation-triangle me-2"></i>Restock Alert</h6>
            ${lowStock.map(([id, s]) => {
                const p = productsDB[id];
                return `<p style="margin:5px 0;font-size:0.9rem;">• <strong>${p ? p.name : id}</strong>: Only ${s.quantity} left (Min: ${s.minThreshold})</p>`;
            }).join('')}
        </div>
        ` : ''}
        
        <h5 style="margin:20px 0 15px;font-weight:700;"><i class="fas fa-shopping-bag me-2"></i>Recent Orders</h5>
        ${ordersDB.length === 0 ? '<p style="color:var(--text-muted);">No orders yet.</p>' : 
          ordersDB.slice(-5).reverse().map(o => `
            <div style="background:#f5f0eb;border-radius:12px;padding:15px;margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;margin-bottom:5px;">
                    <strong>Order #${o.id}</strong>
                    <span style="color:var(--primary);font-weight:700;">Rs. ${o.total.toLocaleString()}</span>
                </div>
                <div style="font-size:0.85rem;color:var(--text-muted);">
                    ${o.items.map(i => `${i.name} x${i.quantity}`).join(', ')}
                </div>
                <div style="font-size:0.8rem;color:#999;margin-top:5px;">${new Date(o.date).toLocaleString()}</div>
            </div>
          `).join('')}
    `;
    
    dashboard.classList.add('open');
}

function closeOwnerDashboard() {
    document.getElementById('aiOwnerDashboard').classList.remove('open');
}

function checkOwnerSession() {
    const session = localStorage.getItem('aiOwnerSession');
    if (session) {
        const age = Date.now() - parseInt(session);
        if (age >= 3600000) {
            localStorage.removeItem('aiOwnerSession');
        }
    }
}

function recordOrder(items, total) {
    const order = {
        id: 'ORD-' + Date.now(),
        items: items,
        total: total,
        date: new Date().toISOString(),
        status: 'pending'
    };
    ordersDB.push(order);
    localStorage.setItem('shineOrders', JSON.stringify(ordersDB));
    
    items.forEach(item => {
        if (stockDB[item.id]) {
            stockDB[item.id].quantity -= item.quantity;
            if (stockDB[item.id].quantity <= stockDB[item.id].minThreshold) {
                console.warn(`STOCK ALERT: ${item.name} is running low!`);
            }
        }
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    // The main DOMContentLoaded listener above already calls initAIAgent and checkOwnerSession, 
    // but to be safe we add them again (no harm if called twice).
    initAIAgent();
    checkOwnerSession();
});