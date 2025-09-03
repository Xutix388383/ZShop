// Product data (based on the sample products from the React app)
const products = [
    {
        id: "1",
        name: "1M Cash Drop",
        description: "Instant in-game cash delivery. Fast, reliable, and undetected method with perfect track record.",
        price: "1.00",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "cash",
        features: ["Instant delivery", "Undetected method", "Perfect track record", "Custom & private", "Safe method"],
        inStock: 999,
    },
    {
        id: "2",
        name: "5M Cash Drop (BEST VALUE)",
        description: "Get 5M in-game cash instantly! Our most popular package with birthday special pricing. Can get 10M with gamepass!",
        price: "5.00",
        originalPrice: "6.00",
        image: "https://images.unsplash.com/photo-1559526324-593bc54ea7bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "cash",
        features: ["5M cash or 10M with gamepass", "Birthday special price", "Instant delivery", "Most popular choice", "Undetected method"],
        inStock: 999,
    },
    {
        id: "3",
        name: "MLD Limited Item",
        description: "Exclusive limited MLD item. Only 4 left in stock! Part of our limited items collection.",
        price: "1.75",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "limited",
        features: ["Extremely rare", "Limited quantity", "Exclusive design", "High demand", "Collector's item"],
        inStock: 4,
    },
    {
        id: "4",
        name: "Star Earring Limited",
        description: "Exclusive Star Earring limited item. High-value accessory with limited availability.",
        price: "3.00",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "limited",
        features: ["Premium limited item", "Exclusive design", "High value", "Limited stock", "Popular choice"],
        inStock: 5,
    },
    {
        id: "5",
        name: "Birthday Special Account",
        description: "Our ultimate birthday special! Get 5M clean cash, 5M bank cash, custom chain of choice, and FREE custom name.",
        price: "6.00",
        originalPrice: "15.00",
        image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "accounts",
        features: ["5M clean cash", "5M bank cash", "Custom chain", "Free custom name", "Birthday special"],
        inStock: 20,
    },
    {
        id: "6",
        name: "Premium Account Bundle",
        description: "Complete gaming account with premium features and instant access.",
        price: "12.00",
        image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "accounts",
        features: ["Premium features", "Instant access", "Full customization", "Account security", "24/7 support"],
        inStock: 15,
    },
    {
        id: "7",
        name: "VIP Upgrade Package",
        description: "Upgrade your account to VIP status with exclusive perks and benefits.",
        price: "8.00",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "upgrades",
        features: ["VIP status", "Exclusive perks", "Priority support", "Special access", "Member benefits"],
        inStock: 50,
    },
    {
        id: "8",
        name: "Gold Membership",
        description: "Gold tier membership with premium benefits and special privileges.",
        price: "15.00",
        image: "https://images.unsplash.com/photo-1434493907317-a46b5bbe7834?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "upgrades",
        features: ["Gold tier access", "Premium benefits", "Special privileges", "Enhanced features", "Monthly rewards"],
        inStock: 25,
    },
    {
        id: "9",
        name: "Custom Service Package",
        description: "Personalized service package tailored to your specific gaming needs.",
        price: "20.00",
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "special",
        features: ["Custom tailored", "Personal consultation", "Unique solution", "Expert service", "Premium support"],
        inStock: 10,
    },
    {
        id: "10",
        name: "Express Service",
        description: "Lightning-fast service delivery with priority processing and instant results.",
        price: "7.50",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "special",
        features: ["Lightning fast", "Priority processing", "Instant results", "Express delivery", "No waiting"],
        inStock: 100,
    }
];

// Global state
let cart = JSON.parse(localStorage.getItem('zSellsCart')) || [];
let currentFilter = 'all';
let selectedProduct = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartUI();
    
    // Set up checkout form handler
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }
});

// Product rendering functions
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const filteredProducts = currentFilter === 'all' 
        ? products 
        : products.filter(product => product.category === currentFilter);
    
    productsGrid.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    const hasDiscount = product.originalPrice && parseFloat(product.originalPrice) > parseFloat(product.price);
    const discountPercent = hasDiscount 
        ? Math.round(((parseFloat(product.originalPrice) - parseFloat(product.price)) / parseFloat(product.originalPrice)) * 100)
        : 0;
    
    const stockBadge = product.inStock === 0 
        ? '<div class="badge badge-out badge-stock">Out of Stock</div>'
        : product.inStock <= 5 
            ? '<div class="badge badge-stock">Low Stock</div>'
            : '';
    
    const discountBadge = hasDiscount 
        ? `<div class="badge badge-discount">${discountPercent}% OFF</div>`
        : '';
    
    return `
        <div class="product-card" onclick="openProductModal('${product.id}')">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${discountBadge}
                ${stockBadge}
            </div>
            <div class="product-content">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div class="price-container">
                        <span class="price">$${parseFloat(product.price).toFixed(2)}</span>
                        ${hasDiscount ? `<span class="original-price">$${parseFloat(product.originalPrice).toFixed(2)}</span>` : ''}
                    </div>
                    <button class="btn btn-primary add-to-cart-btn" 
                            onclick="event.stopPropagation(); addToCart('${product.id}')"
                            ${product.inStock === 0 ? 'disabled' : ''}>
                        ${product.inStock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Filter functions
function filterProducts(category) {
    currentFilter = category;
    
    // Update filter button states
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    renderProducts();
}

// Cart functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || product.inStock === 0) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity < product.inStock) {
            existingItem.quantity += 1;
        } else {
            showToast('Stock Limit', 'Cannot add more items than available in stock', 'error');
            return;
        }
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    localStorage.setItem('zSellsCart', JSON.stringify(cart));
    updateCartUI();
    showToast('Added to Cart', `${product.name} has been added to your cart.`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('zSellsCart', JSON.stringify(cart));
    updateCartUI();
    renderCartItems();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    const product = products.find(p => p.id === productId);
    
    if (!item || !product) return;
    
    const newQuantity = item.quantity + change;
    
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    if (newQuantity > product.inStock) {
        showToast('Stock Limit', 'Cannot add more items than available in stock', 'error');
        return;
    }
    
    item.quantity = newQuantity;
    localStorage.setItem('zSellsCart', JSON.stringify(cart));
    updateCartUI();
    renderCartItems();
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    renderCartItems();
    updateCartTotals();
}

function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
            </div>
        `;
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${parseFloat(item.price).toFixed(2)} each</div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
}

function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0);
    const shipping = cart.length > 0 ? 9.99 : 0;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
    
    // Update checkout totals if checkout modal is open
    const checkoutSubtotal = document.getElementById('checkoutSubtotal');
    const checkoutTax = document.getElementById('checkoutTax');
    const checkoutTotal = document.getElementById('checkoutTotal');
    
    if (checkoutSubtotal) checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (checkoutTax) checkoutTax.textContent = `$${tax.toFixed(2)}`;
    if (checkoutTotal) checkoutTotal.textContent = `$${total.toFixed(2)}`;
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('open');
}

// Modal functions
function openProductModal(productId) {
    selectedProduct = products.find(p => p.id === productId);
    if (!selectedProduct) return;
    
    const modal = document.getElementById('productModal');
    
    document.getElementById('modalProductName').textContent = selectedProduct.name;
    document.getElementById('modalProductImage').src = selectedProduct.image;
    document.getElementById('modalProductImage').alt = selectedProduct.name;
    document.getElementById('modalProductDescription').textContent = selectedProduct.description;
    document.getElementById('modalProductPrice').textContent = `$${parseFloat(selectedProduct.price).toFixed(2)}`;
    
    if (selectedProduct.originalPrice) {
        document.getElementById('modalProductOriginalPrice').textContent = `$${parseFloat(selectedProduct.originalPrice).toFixed(2)}`;
        document.getElementById('modalProductOriginalPrice').style.display = 'block';
    } else {
        document.getElementById('modalProductOriginalPrice').style.display = 'none';
    }
    
    const featuresContainer = document.getElementById('modalProductFeatures');
    featuresContainer.innerHTML = selectedProduct.features.map(feature => 
        `<div class="feature"><i class="fas fa-check"></i> ${feature}</div>`
    ).join('');
    
    modal.classList.add('show');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('show');
    selectedProduct = null;
}

function addToCartFromModal() {
    if (selectedProduct) {
        addToCart(selectedProduct.id);
        closeProductModal();
    }
}

function openCheckout() {
    if (cart.length === 0) {
        showToast('Empty Cart', 'Add items to your cart before checking out.', 'error');
        return;
    }
    
    // Populate checkout items
    const checkoutItems = document.getElementById('checkoutItems');
    checkoutItems.innerHTML = cart.map(item => `
        <div class="summary-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="summary-item-info">
                <div class="summary-item-name">${item.name}</div>
                <div class="summary-item-details">Qty: ${item.quantity}</div>
                <div class="summary-item-price">$${(parseFloat(item.price) * item.quantity).toFixed(2)}</div>
            </div>
        </div>
    `).join('');
    
    updateCartTotals();
    document.getElementById('checkoutModal').classList.add('show');
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('show');
}

function handleCheckoutSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const orderData = {
        firstName: formData.get('firstName') || document.getElementById('firstName').value,
        lastName: formData.get('lastName') || document.getElementById('lastName').value,
        email: formData.get('email') || document.getElementById('email').value,
        street: formData.get('street') || document.getElementById('street').value,
        city: formData.get('city') || document.getElementById('city').value,
        zipCode: formData.get('zipCode') || document.getElementById('zipCode').value,
        items: cart
    };
    
    // Generate order ID
    const orderId = 'ORD' + Date.now().toString().slice(-8);
    
    // Clear cart
    cart = [];
    localStorage.setItem('zSellsCart', JSON.stringify(cart));
    updateCartUI();
    
    // Close checkout modal
    closeCheckout();
    
    // Show success modal
    document.getElementById('orderId').textContent = orderId;
    document.getElementById('successModal').classList.add('show');
    
    showToast('Order Placed!', 'Your order has been placed successfully. Payment instructions will be sent to your email.', 'success');
}

function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('show');
}

// Utility functions
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function showToast(title, message, type = 'success') {
    const toastContainer = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
    `;
    
    toastContainer.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Remove toast after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toastContainer.removeChild(toast), 300);
    }, 4000);
}

// Close modals when clicking outside
document.addEventListener('click', function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.classList.remove('show');
        }
    });
});

// Close cart when clicking outside
document.addEventListener('click', function(event) {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartIcon = document.querySelector('.cart-icon');
    
    if (cartSidebar.classList.contains('open') && 
        !cartSidebar.contains(event.target) && 
        !cartIcon.contains(event.target)) {
        cartSidebar.classList.remove('open');
    }
});

// Handle escape key to close modals and cart
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        document.querySelectorAll('.modal.show').forEach(modal => {
            modal.classList.remove('show');
        });
        
        const cartSidebar = document.getElementById('cartSidebar');
        if (cartSidebar.classList.contains('open')) {
            cartSidebar.classList.remove('open');
        }
    }
});