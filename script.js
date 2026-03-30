const products = [
    { id: 1, name: "Sony WH-1000XM4 Wireless Headphones", category: "electronics", price: 12999, originalPrice: 15999, image: "🎧", rating: 4.8, sold: 1234, stock: 50, description: "Industry-leading noise cancellation", flashSale: true, flashPrice: 9999, dateAdded: "2024-01-15" },
    { id: 2, name: "Apple Watch Series 9", category: "electronics", price: 25999, originalPrice: 29999, image: "⌚", rating: 4.7, sold: 856, stock: 30, description: "Advanced health features", flashSale: false, dateAdded: "2024-01-20" },
    { id: 3, name: "Herschel Heritage Backpack", category: "fashion", price: 2899, originalPrice: 3499, image: "🎒", rating: 4.6, sold: 2341, stock: 100, description: "Classic style", flashSale: false, dateAdded: "2024-01-10" },
    { id: 4, name: "Uniqlo Supima Cotton T-Shirt", category: "fashion", price: 599, originalPrice: 799, image: "👕", rating: 4.5, sold: 5678, stock: 200, description: "Premium quality", flashSale: true, flashPrice: 399, dateAdded: "2024-01-25" },
    { id: 5, name: "Xiaomi Mi LED Smart Desk Lamp", category: "home", price: 1899, originalPrice: 2299, image: "💡", rating: 4.4, sold: 3421, stock: 80, description: "Smart lighting", flashSale: false, dateAdded: "2024-01-05" },
    { id: 6, name: "Starbucks Ceramic Mug Set", category: "home", price: 1299, originalPrice: 1599, image: "☕", rating: 4.9, sold: 4567, stock: 150, description: "Elegant design", flashSale: true, flashPrice: 999, dateAdded: "2024-01-18" },
    { id: 7, name: "Foreo Luna Mini 3", category: "beauty", price: 8999, originalPrice: 10999, image: "✨", rating: 4.3, sold: 678, stock: 40, description: "Gentle cleansing", flashSale: false, dateAdded: "2024-01-12" },
    { id: 8, name: "Dyson Supersonic Hair Dryer", category: "beauty", price: 24999, originalPrice: 29999, image: "💇", rating: 4.8, sold: 234, stock: 25, description: "Fast drying", flashSale: false, dateAdded: "2024-01-08" },
    { id: 9, name: "JBL Charge 5 Speaker", category: "electronics", price: 8999, originalPrice: 10999, image: "🔊", rating: 4.6, sold: 1890, stock: 60, description: "Powerful sound", flashSale: true, flashPrice: 6999, dateAdded: "2024-01-22" },
    { id: 10, name: "Levi's 511 Slim Fit Jeans", category: "fashion", price: 2499, originalPrice: 2999, image: "👖", rating: 4.4, sold: 3456, stock: 120, description: "Classic denim", flashSale: false, dateAdded: "2024-01-14" },
    { id: 11, name: "Muji Aromatherapy Diffuser", category: "home", price: 1599, originalPrice: 1999, image: "🌸", rating: 4.7, sold: 2789, stock: 90, description: "Ultrasonic diffuser", flashSale: false, dateAdded: "2024-01-19" },
    { id: 12, name: "The Ordinary Vitamin C Serum", category: "beauty", price: 699, originalPrice: 899, image: "💧", rating: 4.5, sold: 5678, stock: 200, description: "Brightening formula", flashSale: false, dateAdded: "2024-01-23" }
];

let cart = [];
let currentUser = null;
let orders = [];
let referrals = [];
let loyaltyPoints = 0;
let flashSaleEndTime = new Date();
flashSaleEndTime.setHours(flashSaleEndTime.getHours() + 2);
let compareList = [];

const productsGrid = document.getElementById('productsGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartIcon = document.getElementById('cartIcon');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categories = document.querySelectorAll('.category');
const checkoutBtn = document.getElementById('checkoutBtn');
const userIcon = document.getElementById('userIcon');
const ordersIcon = document.getElementById('ordersIcon');
const filterIcon = document.getElementById('filterIcon');
const filterSidebar = document.getElementById('filterSidebar');
const closeFilter = document.getElementById('closeFilter');
const applyFilterBtn = document.getElementById('applyFilterBtn');
const resetFilterBtn = document.getElementById('resetFilterBtn');
const priceMin = document.getElementById('priceMin');
const priceMax = document.getElementById('priceMax');
const minPriceValue = document.getElementById('minPriceValue');
const maxPriceValue = document.getElementById('maxPriceValue');
const sortBy = document.getElementById('sortBy');
const darkModeToggle = document.getElementById('darkModeToggle');
const referralBtn = document.getElementById('referralBtn');

const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const profileModal = document.getElementById('profileModal');
const ordersModal = document.getElementById('ordersModal');
const compareModal = document.getElementById('compareModal');
const referralModal = document.getElementById('referralModal');
const faqModal = document.getElementById('faqModal');
const closeLoginModal = document.getElementById('closeLoginModal');
const closeRegisterModal = document.getElementById('closeRegisterModal');
const closeProfileModal = document.getElementById('closeProfileModal');
const closeOrdersModal = document.getElementById('closeOrdersModal');
const closeCompareModal = document.getElementById('closeCompareModal');
const closeReferralModal = document.getElementById('closeReferralModal');
const closeFaqModal = document.getElementById('closeFaqModal');
const switchToRegister = document.getElementById('switchToRegister');
const switchToLogin = document.getElementById('switchToLogin');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const logoutBtn = document.getElementById('logoutBtn');
const faqBtn = document.getElementById('faqBtn');
const serviceBtn = document.getElementById('serviceBtn');
const shopNowBtn = document.getElementById('shopNowBtn');
const homeLink = document.getElementById('homeLink');

let currentCategory = 'all';
let currentSearchTerm = '';
let currentFilters = {
    minPrice: 0,
    maxPrice: 30000,
    minRating: 0
};

function init() {
    setTimeout(() => {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.classList.add('hide');
            setTimeout(() => {
                loadingOverlay.style.display = 'none';
            }, 300);
        }
    }, 500);
    
    loadData();
    displayProducts();
    setupEventListeners();
    setupFaqToggle();
    startFlashSaleTimer();
    loadDarkMode();
    updateRecommendations();
}

function loadData() {
    const savedCart = localStorage.getItem('kervshopifyCart');
    if (savedCart) cart = JSON.parse(savedCart);
    
    const savedUser = localStorage.getItem('kervshopifyUser');
    if (savedUser) currentUser = JSON.parse(savedUser);
    
    const savedOrders = localStorage.getItem('kervshopifyOrders');
    if (savedOrders) orders = JSON.parse(savedOrders);
    
    const savedReferrals = localStorage.getItem('kervshopifyReferrals');
    if (savedReferrals) referrals = JSON.parse(savedReferrals);
    
    const savedPoints = localStorage.getItem('kervshopifyPoints');
    if (savedPoints) loyaltyPoints = parseInt(savedPoints);
    
    const savedCompare = localStorage.getItem('kervshopifyCompare');
    if (savedCompare) compareList = JSON.parse(savedCompare);
    
    updateCartUI();
    updateUserUI();
}

function saveCart() {
    localStorage.setItem('kervshopifyCart', JSON.stringify(cart));
}

function saveUser() {
    if (currentUser) {
        localStorage.setItem('kervshopifyUser', JSON.stringify(currentUser));
    } else {
        localStorage.removeItem('kervshopifyUser');
    }
}

function saveOrders() {
    localStorage.setItem('kervshopifyOrders', JSON.stringify(orders));
}

function saveReferrals() {
    localStorage.setItem('kervshopifyReferrals', JSON.stringify(referrals));
}

function savePoints() {
    localStorage.setItem('kervshopifyPoints', loyaltyPoints.toString());
}

function saveCompareList() {
    localStorage.setItem('kervshopifyCompare', JSON.stringify(compareList));
}

function updateUserUI() {
    if (currentUser) {
        userIcon.innerHTML = `<i class="fas fa-user-check"></i><span class="nav-label">${currentUser.fullName.split(' ')[0]}</span>`;
        ordersIcon.style.display = 'flex';
    } else {
        userIcon.innerHTML = `<i class="fas fa-user"></i><span class="nav-label">Account</span>`;
        ordersIcon.style.display = 'none';
    }
}

function login(email, password) {
    const users = JSON.parse(localStorage.getItem('kervshopifyUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = {
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            phone: user.phone,
            address: user.address,
            memberSince: user.memberSince,
            referralCode: user.referralCode
        };
        saveUser();
        updateUserUI();
        closeModal(loginModal);
        showToast(`Welcome back, ${user.fullName}!`, 'success');
        updateRecommendations();
        return true;
    } else {
        showToast('Invalid email or password!', 'error');
        return false;
    }
}

function register(userData) {
    const users = JSON.parse(localStorage.getItem('kervshopifyUsers') || '[]');
    
    if (users.find(u => u.email === userData.email)) {
        showToast('Email already registered!', 'error');
        return false;
    }
    
    const referralCode = 'KERV' + Math.random().toString(36).substring(2, 8).toUpperCase();
    
    const newUser = {
        id: Date.now(),
        ...userData,
        referralCode: referralCode,
        memberSince: new Date().toISOString().split('T')[0]
    };
    
    users.push(newUser);
    localStorage.setItem('kervshopifyUsers', JSON.stringify(users));
    
    currentUser = {
        id: newUser.id,
        fullName: newUser.fullName,
        email: newUser.email,
        phone: newUser.phone,
        address: newUser.address,
        memberSince: newUser.memberSince,
        referralCode: newUser.referralCode
    };
    saveUser();
    updateUserUI();
    closeModal(registerModal);
    showToast(`Welcome to KervShopLify, ${newUser.fullName}!`, 'success');
    
    const urlParams = new URLSearchParams(window.location.search);
    const referrerCode = urlParams.get('ref');
    if (referrerCode) {
        addReferral(referrerCode, newUser.id);
    }
    
    return true;
}

function logout() {
    currentUser = null;
    saveUser();
    updateUserUI();
    cart = [];
    saveCart();
    updateCartUI();
    closeModal(profileModal);
    showToast('Logged out successfully!', 'info');
}

function addReferral(referrerCode, newUserId) {
    const users = JSON.parse(localStorage.getItem('kervshopifyUsers') || '[]');
    const referrer = users.find(u => u.referralCode === referrerCode);
    
    if (referrer && referrer.id !== newUserId) {
        const newReferral = {
            id: Date.now(),
            referrerId: referrer.id,
            referredUserId: newUserId,
            date: new Date().toISOString(),
            pointsEarned: 100
        };
        
        referrals.push(newReferral);
        saveReferrals();
        
        let referrerPoints = parseInt(localStorage.getItem(`points_${referrer.id}`) || '0');
        referrerPoints += 100;
        localStorage.setItem(`points_${referrer.id}`, referrerPoints);
        
        if (currentUser && currentUser.id === referrer.id) {
            loyaltyPoints = referrerPoints;
            savePoints();
        }
        
        showToast(`You earned 100 points from referral!`, 'success');
    }
}

function getReferralStats() {
    if (!currentUser) return { total: 0, points: 0 };
    
    const userReferrals = referrals.filter(r => r.referrerId === currentUser.id);
    const points = parseInt(localStorage.getItem(`points_${currentUser.id}`) || '0');
    
    return {
        total: userReferrals.length,
        points: points
    };
}

function copyReferralCode() {
    if (!currentUser) {
        showToast('Please login to get your referral code!', 'warning');
        openModal(loginModal);
        return;
    }
    
    const code = currentUser.referralCode;
    navigator.clipboard.writeText(code);
    showToast('Referral code copied! Share with friends!', 'success');
}

function shareOnFacebook() {
    if (!currentUser) {
        showToast('Please login to share!', 'warning');
        return;
    }
    const url = encodeURIComponent(window.location.href + '?ref=' + currentUser.referralCode);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
}

function shareOnTwitter() {
    if (!currentUser) {
        showToast('Please login to share!', 'warning');
        return;
    }
    const text = encodeURIComponent(`Check out KervShopLify! Use my referral code ${currentUser.referralCode} to get started!`);
    const url = encodeURIComponent(window.location.href + '?ref=' + currentUser.referralCode);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
}

function shareOnWhatsApp() {
    if (!currentUser) {
        showToast('Please login to share!', 'warning');
        return;
    }
    const text = encodeURIComponent(`Check out KervShopLify! Use my referral code ${currentUser.referralCode} to get started! ${window.location.href}?ref=${currentUser.referralCode}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
}

function copyShareLink() {
    if (!currentUser) {
        showToast('Please login to share!', 'warning');
        return;
    }
    const link = window.location.href + '?ref=' + currentUser.referralCode;
    navigator.clipboard.writeText(link);
    showToast('Share link copied!', 'success');
}

function startFlashSaleTimer() {
    function updateTimer() {
        const now = new Date();
        const timeLeft = flashSaleEndTime - now;
        
        if (timeLeft <= 0) {
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }
        
        const hours = Math.floor(timeLeft / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        
        setTimeout(updateTimer, 1000);
    }
    updateTimer();
}

function displayProducts() {
    let filteredProducts = [...products];
    
    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
    }
    
    if (currentSearchTerm.trim() !== '') {
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
            p.category.toLowerCase().includes(currentSearchTerm.toLowerCase())
        );
    }
    
    filteredProducts = filteredProducts.filter(p => 
        p.price >= currentFilters.minPrice && p.price <= currentFilters.maxPrice
    );
    
    if (currentFilters.minRating > 0) {
        filteredProducts = filteredProducts.filter(p => p.rating >= currentFilters.minRating);
    }
    
    const sortValue = sortBy.value;
    switch(sortValue) {
        case 'price_asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price_desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'popular':
            filteredProducts.sort((a, b) => b.sold - a.sold);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
            break;
    }
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="text-align: center; padding: 60px; grid-column: 1/-1;">
                <i class="fas fa-search" style="font-size: 60px; color: #ccc;"></i>
                <h3>No products found</h3>
                <button onclick="resetFilters()" style="margin-top: 15px; padding: 10px 20px; background: #ee4d2d; color: white; border: none; border-radius: 8px; cursor: pointer;">Reset Filters</button>
            </div>
        `;
        return;
    }
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            ${product.flashSale ? '<div class="flash-badge">⚡ FLASH SALE</div>' : ''}
            ${product.originalPrice && !product.flashSale ? '<div class="sale-badge">SALE</div>' : ''}
            <div class="product-image">
                <span style="font-size: 80px;">${product.image}</span>
            </div>
            <div class="product-info">
                <div class="product-name" title="${product.name}">${product.name}</div>
                <div class="product-category">${product.category}</div>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span style="color: #999;">(${product.rating})</span>
                </div>
                <div class="product-price">
                    ${product.flashSale && product.flashPrice ? 
                        `₱${product.flashPrice.toLocaleString()}
                         <span class="original-price">₱${product.price.toLocaleString()}</span>` :
                        `₱${product.price.toLocaleString()}`
                    }
                </div>
                <div class="product-actions">
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add
                    </button>
                    <button class="compare-btn" onclick="addToCompare(${product.id})" title="Compare">
                        <i class="fas fa-chart-line"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    let stars = '';
    for (let i = 0; i < fullStars; i++) stars += '<i class="fas fa-star"></i>';
    for (let i = fullStars; i < 5; i++) stars += '<i class="far fa-star"></i>';
    return stars;
}

function updateRecommendations() {
    const recommendationsGrid = document.getElementById('recommendationsGrid');
    if (!recommendationsGrid) return;
    
    let recommended = [];
    
    if (currentUser && orders.length > 0) {
        const userOrders = orders.filter(o => o.userId === currentUser.id);
        const purchasedCategories = {};
        userOrders.forEach(order => {
            order.items.forEach(item => {
                const product = products.find(p => p.name === item.name);
                if (product) {
                    purchasedCategories[product.category] = (purchasedCategories[product.category] || 0) + 1;
                }
            });
        });
        
        const topCategory = Object.keys(purchasedCategories).reduce((a, b) => 
            purchasedCategories[a] > purchasedCategories[b] ? a : b, '');
        
        recommended = products.filter(p => 
            p.category === topCategory && 
            !userOrders.some(o => o.items.some(i => i.name === p.name))
        ).slice(0, 4);
    }
    
    if (recommended.length === 0) {
        recommended = products.sort(() => 0.5 - Math.random()).slice(0, 4);
    }
    
    recommendationsGrid.innerHTML = recommended.map(product => `
        <div class="product-card">
            <div class="product-image" style="height: 150px;">
                <span style="font-size: 50px;">${product.image}</span>
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">₱${product.price.toLocaleString()}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

function addToCart(productId) {
    if (!currentUser) {
        showToast('Please login to add items to cart!', 'warning');
        openModal(loginModal);
        return;
    }
    
    const product = products.find(p => p.id === productId);
    const finalPrice = product.flashSale && product.flashPrice ? product.flashPrice : product.price;
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity += 1;
            showToast(`Added another ${product.name} to cart!`, 'success');
        } else {
            showToast(`Only ${product.stock} items in stock!`, 'error');
            return;
        }
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: finalPrice,
            image: product.image,
            quantity: 1,
            stock: product.stock
        });
        showToast(`${product.name} added to cart!`, 'success');
    }
    
    saveCart();
    updateCartUI();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `<div class="empty-cart"><i class="fas fa-shopping-cart"></i><p>Your cart is empty</p></div>`;
        cartSubtotal.textContent = '₱0';
        cartTotal.textContent = '₱0';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image"><span>${item.image}</span></div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₱${(item.price * item.quantity).toLocaleString()}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <span class="remove-item" onclick="removeFromCart(${item.id})">Remove</span>
                </div>
            </div>
        </div>
    `).join('');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 1000 ? 0 : 99;
    const total = subtotal + shipping;
    
    cartSubtotal.textContent = `₱${subtotal.toLocaleString()}`;
    cartTotal.textContent = `₱${total.toLocaleString()}`;
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        const newQuantity = item.quantity + change;
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else if (newQuantity <= item.stock) {
            item.quantity = newQuantity;
            saveCart();
            updateCartUI();
        } else {
            showToast(`Only ${item.stock} items available!`, 'error');
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    showToast('Item removed from cart', 'info');
}

function addToCompare(productId) {
    const product = products.find(p => p.id === productId);
    if (compareList.length >= 3) {
        showToast('You can compare up to 3 products only!', 'warning');
        return;
    }
    if (compareList.find(p => p.id === productId)) {
        showToast('Product already in comparison!', 'info');
        return;
    }
    compareList.push(product);
    saveCompareList();
    showToast(`${product.name} added to comparison!`, 'success');
}

function showComparison() {
    if (compareList.length < 2) {
        showToast('Add at least 2 products to compare!', 'warning');
        return;
    }
    
    const compareContent = document.getElementById('compareContent');
    compareContent.innerHTML = `
        <div class="compare-table">
            <div class="compare-row compare-header">
                <div class="compare-cell">Features</div>
                ${compareList.map(p => `<div class="compare-cell">${p.image} ${p.name}</div>`).join('')}
            </div>
            <div class="compare-row">
                <div class="compare-cell">Price</div>
                ${compareList.map(p => `<div class="compare-cell">₱${p.price.toLocaleString()}</div>`).join('')}
            </div>
            <div class="compare-row">
                <div class="compare-cell">Rating</div>
                ${compareList.map(p => `<div class="compare-cell">${generateStars(p.rating)} (${p.rating})</div>`).join('')}
            </div>
            <div class="compare-row">
                <div class="compare-cell">Sold</div>
                ${compareList.map(p => `<div class="compare-cell">${p.sold} units</div>`).join('')}
            </div>
            <div class="compare-row">
                <div class="compare-cell">Stock</div>
                ${compareList.map(p => `<div class="compare-cell">${p.stock} left</div>`).join('')}
            </div>
            <div class="compare-row">
                <div class="compare-cell">Action</div>
                ${compareList.map(p => `<div class="compare-cell"><button onclick="addToCart(${p.id}); closeModal(compareModal);">Add to Cart</button></div>`).join('')}
            </div>
        </div>
    `;
    
    openModal(compareModal);
}

function checkout() {
    if (!currentUser) {
        showToast('Please login to checkout!', 'warning');
        openModal(loginModal);
        return;
    }
    
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'warning');
        return;
    }
    
    if (!currentUser.address) {
        showToast('Please add your delivery address in profile!', 'warning');
        showProfile();
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 1000 ? 0 : 99;
    const total = subtotal + shipping;
    
    const pointsEarned = Math.floor(total / 10);
    loyaltyPoints += pointsEarned;
    savePoints();
    
    const newOrder = {
        id: Date.now(),
        userId: currentUser.id,
        date: new Date().toLocaleDateString(),
        items: [...cart],
        subtotal: subtotal,
        shipping: shipping,
        total: total,
        status: 'Processing',
        address: currentUser.address,
        trackingNumber: 'TRK' + Math.floor(Math.random() * 1000000)
    };
    
    orders.push(newOrder);
    saveOrders();
    
    cart = [];
    saveCart();
    updateCartUI();
    closeCartSidebar();
    
    showToast(`Order placed! You earned ${pointsEarned} points!`, 'success');
    
    setTimeout(() => {
        if (confirm(`Order #${newOrder.id} placed!\nTotal: ₱${total.toLocaleString()}\nPoints Earned: ${pointsEarned}\n\nView your orders?`)) {
            showOrders();
        }
    }, 500);
}

function applyFilters() {
    currentFilters.minPrice = parseInt(priceMin.value);
    currentFilters.maxPrice = parseInt(priceMax.value);
    
    const ratingFilters = document.querySelectorAll('.rating-filter input:checked');
    if (ratingFilters.length > 0) {
        currentFilters.minRating = Math.max(...Array.from(ratingFilters).map(r => parseInt(r.value)));
    } else {
        currentFilters.minRating = 0;
    }
    
    displayProducts();
    closeFilterSidebar();
    showToast('Filters applied!', 'success');
}

function resetFilters() {
    priceMin.value = 0;
    priceMax.value = 30000;
    minPriceValue.textContent = '0';
    maxPriceValue.textContent = '30000';
    sortBy.value = 'default';
    document.querySelectorAll('.rating-filter input').forEach(cb => cb.checked = false);
    currentFilters = { minPrice: 0, maxPrice: 30000, minRating: 0 };
    currentCategory = 'all';
    currentSearchTerm = '';
    searchInput.value = '';
    categories.forEach(cat => {
        if (cat.dataset.category === 'all') cat.classList.add('active');
        else cat.classList.remove('active');
    });
    displayProducts();
    closeFilterSidebar();
    showToast('All filters reset!', 'success');
}

function openCart() {
    if (!currentUser) {
        showToast('Please login to view cart!', 'warning');
        openModal(loginModal);
        return;
    }
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function openFilterSidebar() {
    filterSidebar.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeFilterSidebar() {
    filterSidebar.classList.remove('open');
    document.body.style.overflow = 'auto';
}

function searchProducts() {
    currentSearchTerm = searchInput.value;
    displayProducts();
}

function filterByCategory(category) {
    currentCategory = category;
    categories.forEach(cat => {
        if (cat.dataset.category === category) cat.classList.add('active');
        else cat.classList.remove('active');
    });
    displayProducts();
}

function openModal(modal) {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${message}`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function showProfile() {
    if (!currentUser) {
        openModal(loginModal);
        return;
    }
    
    const profileInfo = document.getElementById('profileInfo');
    const stats = getReferralStats();
    const userOrders = orders.filter(o => o.userId === currentUser.id);
    
    profileInfo.innerHTML = `
        <div class="profile-info-item"><div class="profile-info-label">Name:</div><div class="profile-info-value">${currentUser.fullName}</div></div>
        <div class="profile-info-item"><div class="profile-info-label">Email:</div><div class="profile-info-value">${currentUser.email}</div></div>
        ${currentUser.phone ? `<div class="profile-info-item"><div class="profile-info-label">Phone:</div><div class="profile-info-value">${currentUser.phone}</div></div>` : ''}
        ${currentUser.address ? `<div class="profile-info-item"><div class="profile-info-label">Address:</div><div class="profile-info-value">${currentUser.address}</div></div>` : ''}
        <div class="profile-info-item"><div class="profile-info-label">Referral Code:</div><div class="profile-info-value"><strong>${currentUser.referralCode}</strong></div></div>
    `;
    
    document.getElementById('totalOrders').textContent = userOrders.length;
    document.getElementById('pointsBalance').textContent = loyaltyPoints;
    document.getElementById('referralCount').textContent = stats.total;
    
    openModal(profileModal);
}

function showOrders() {
    if (!currentUser) {
        openModal(loginModal);
        return;
    }
    
    const ordersContent = document.getElementById('ordersContent');
    const userOrders = orders.filter(o => o.userId === currentUser.id);
    
    if (userOrders.length === 0) {
        ordersContent.innerHTML = `<div class="empty-orders"><i class="fas fa-truck"></i><h3>No Orders Yet</h3><p>Start shopping to see your orders!</p></div>`;
    } else {
        ordersContent.innerHTML = userOrders.map(order => `
            <div class="order-card">
                <div class="order-header"><span class="order-id">Order #${order.id}</span><span class="order-date">${order.date}</span></div>
                <div class="order-status status-${order.status.toLowerCase()}">${order.status}</div>
                <div class="order-items">${order.items.map(item => `<div class="order-item">${item.quantity}x ${item.name} - ₱${(item.price * item.quantity).toLocaleString()}</div>`).join('')}</div>
                <div class="order-total">Total: ₱${order.total.toLocaleString()}</div>
                <div class="order-tracking">Tracking: ${order.trackingNumber}</div>
            </div>
        `).join('');
    }
    
    openModal(ordersModal);
}

function showReferralModal() {
    if (!currentUser) {
        openModal(loginModal);
        return;
    }
    
    const stats = getReferralStats();
    document.getElementById('referralCodeDisplay').textContent = currentUser.referralCode;
    document.getElementById('totalReferralsDisplay').textContent = stats.total;
    document.getElementById('pointsEarnedDisplay').textContent = stats.points;
    
    openModal(referralModal);
}

function openServiceCenter() {
    window.open('https://www.facebook.com/share/18MVoNa5nM/', '_blank');
}

function scrollToProducts() {
    document.querySelector('.products-container').scrollIntoView({ behavior: 'smooth' });
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    darkModeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

function loadDarkMode() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

function setupFaqToggle() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => item.classList.toggle('active'));
    });
}

function syncPriceRange() {
    minPriceValue.textContent = priceMin.value;
    maxPriceValue.textContent = priceMax.value;
    if (parseInt(priceMin.value) > parseInt(priceMax.value)) {
        priceMin.value = priceMax.value;
        minPriceValue.textContent = priceMax.value;
    }
}

function setupEventListeners() {
    cartIcon.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);
    searchBtn.addEventListener('click', searchProducts);
    searchInput.addEventListener('keypress', e => e.key === 'Enter' && searchProducts());
    checkoutBtn.addEventListener('click', checkout);
    userIcon.addEventListener('click', () => currentUser ? showProfile() : openModal(loginModal));
    ordersIcon.addEventListener('click', showOrders);
    filterIcon.addEventListener('click', openFilterSidebar);
    closeFilter.addEventListener('click', closeFilterSidebar);
    applyFilterBtn.addEventListener('click', applyFilters);
    resetFilterBtn.addEventListener('click', resetFilters);
    priceMin.addEventListener('input', syncPriceRange);
    priceMax.addEventListener('input', syncPriceRange);
    darkModeToggle.addEventListener('click', toggleDarkMode);
    referralBtn.addEventListener('click', showReferralModal);
    
    closeLoginModal.addEventListener('click', () => closeModal(loginModal));
    closeRegisterModal.addEventListener('click', () => closeModal(registerModal));
    closeProfileModal.addEventListener('click', () => closeModal(profileModal));
    closeOrdersModal.addEventListener('click', () => closeModal(ordersModal));
    closeCompareModal.addEventListener('click', () => closeModal(compareModal));
    closeReferralModal.addEventListener('click', () => closeModal(referralModal));
    closeFaqModal.addEventListener('click', () => closeModal(faqModal));
    
    switchToRegister.addEventListener('click', e => { e.preventDefault(); closeModal(loginModal); openModal(registerModal); });
    switchToLogin.addEventListener('click', e => { e.preventDefault(); closeModal(registerModal); openModal(loginModal); });
    
    loginForm.addEventListener('submit', e => {
        e.preventDefault();
        login(document.getElementById('loginEmail').value, document.getElementById('loginPassword').value);
        e.target.reset();
    });
    
    registerForm.addEventListener('submit', e => {
        e.preventDefault();
        const password = document.getElementById('regPassword').value;
        const confirm = document.getElementById('regConfirmPassword').value;
        if (password !== confirm) { showToast('Passwords do not match!', 'error'); return; }
        if (password.length < 6) { showToast('Password must be at least 6 characters!', 'error'); return; }
        register({
            fullName: document.getElementById('regFullName').value,
            email: document.getElementById('regEmail').value,
            phone: document.getElementById('regPhone').value,
            address: document.getElementById('regAddress').value,
            password: password
        });
        e.target.reset();
    });
    
    logoutBtn.addEventListener('click', logout);
    faqBtn.addEventListener('click', () => openModal(faqModal));
    serviceBtn.addEventListener('click', openServiceCenter);
    shopNowBtn.addEventListener('click', scrollToProducts);
    homeLink.addEventListener('click', () => { resetFilters(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    
    window.addEventListener('click', e => {
        if (e.target === loginModal) closeModal(loginModal);
        if (e.target === registerModal) closeModal(registerModal);
        if (e.target === profileModal) closeModal(profileModal);
        if (e.target === ordersModal) closeModal(ordersModal);
        if (e.target === compareModal) closeModal(compareModal);
        if (e.target === referralModal) closeModal(referralModal);
        if (e.target === faqModal) closeModal(faqModal);
    });
    
    categories.forEach(cat => {
        cat.addEventListener('click', () => filterByCategory(cat.dataset.category));
    });
}

function filterOrders(status) {
    if (!currentUser) return;
    
    const userOrders = orders.filter(o => o.userId === currentUser.id);
    let filteredOrders = userOrders;
    
    if (status !== 'all') {
        filteredOrders = userOrders.filter(o => o.status.toLowerCase() === status.toLowerCase());
    }
    
    displayOrdersInModal(filteredOrders);
    
    document.querySelectorAll('.order-filter-btn').forEach(btn => {
        if (btn.dataset.status === status) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function displayOrdersInModal(ordersToShow) {
    const ordersContent = document.getElementById('ordersContent');
    
    if (ordersToShow.length === 0) {
        ordersContent.innerHTML = `
            <div class="empty-orders">
                <i class="fas fa-inbox"></i>
                <h3>No Orders Found</h3>
                <p>You haven't placed any orders in this category yet.</p>
                <button onclick="closeModal(ordersModal); scrollToProducts();">Start Shopping</button>
            </div>
        `;
        return;
    }
    
    ordersContent.innerHTML = ordersToShow.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div class="order-id">
                    <i class="fas fa-receipt"></i> Order #${order.id}
                </div>
                <div class="order-date">
                    <i class="fas fa-calendar-alt"></i> ${order.date}
                </div>
            </div>
            
            <div class="order-status status-${order.status.toLowerCase()}">
                ${order.status}
            </div>
            
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <div class="order-item-image">
                            <span>${item.image}</span>
                        </div>
                        <div class="order-item-details">
                            <div class="order-item-name">${item.name}</div>
                            <div class="order-item-meta">
                                <span class="order-item-quantity">Qty: ${item.quantity}</span>
                                <span class="order-item-price">₱${(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="order-summary">
                <div class="summary-row">
                    <span>Subtotal:</span>
                    <span>₱${order.subtotal.toLocaleString()}</span>
                </div>
                <div class="summary-row">
                    <span>Shipping:</span>
                    <span>₱${order.shipping.toLocaleString()}</span>
                </div>
                <div class="summary-row total">
                    <span>Total:</span>
                    <span>₱${order.total.toLocaleString()}</span>
                </div>
            </div>
            
            ${order.address ? `
                <div class="delivery-address">
                    <h4><i class="fas fa-map-marker-alt"></i> Delivery Address</h4>
                    <p>${order.address}</p>
                </div>
            ` : ''}
            
            <div class="order-footer">
                <div class="order-tracking">
                    <i class="fas fa-truck"></i>
                    <span>Tracking: </span>
                    <span class="order-tracking-code">${order.trackingNumber || 'Pending'}</span>
                    ${order.trackingNumber ? `<button class="copy-tracking-btn" onclick="copyTrackingNumber('${order.trackingNumber}')"><i class="fas fa-copy"></i></button>` : ''}
                </div>
                <div class="order-actions">
                    ${order.status === 'Processing' ? `<button class="order-action-btn secondary" onclick="cancelOrder(${order.id})"><i class="fas fa-times"></i> Cancel</button>` : ''}
                    ${order.status === 'Delivered' ? `<button class="order-action-btn primary" onclick="writeReview(${order.id})"><i class="fas fa-star"></i> Write Review</button>` : ''}
                    <button class="order-action-btn secondary" onclick="trackOrder(${order.id})"><i class="fas fa-map-marker-alt"></i> Track</button>
                </div>
            </div>
            
            <div class="order-timeline">
                ${generateOrderTimeline(order)}
            </div>
        </div>
    `).join('');
}

function generateOrderTimeline(order) {
    const timelineSteps = [
        { status: 'Order Placed', date: order.date, icon: 'fa-check-circle', completed: true },
        { status: 'Processing', date: order.date, icon: 'fa-cog', completed: order.status !== 'Processing' },
        { status: 'Shipped', date: order.status === 'Shipped' || order.status === 'Delivered' ? order.date : 'Pending', icon: 'fa-truck', completed: order.status === 'Shipped' || order.status === 'Delivered' },
        { status: 'Delivered', date: order.status === 'Delivered' ? order.date : 'Pending', icon: 'fa-home', completed: order.status === 'Delivered' }
    ];
    
    let currentStep = 0;
    if (order.status === 'Processing') currentStep = 1;
    if (order.status === 'Shipped') currentStep = 2;
    if (order.status === 'Delivered') currentStep = 3;
    
    return timelineSteps.map((step, index) => `
        <div class="timeline-item">
            <div class="timeline-icon ${index <= currentStep ? 'completed' : ''} ${index === currentStep && order.status !== 'Delivered' ? 'current' : ''}">
                <i class="fas ${step.icon}"></i>
            </div>
            <div class="timeline-content">
                <div class="timeline-title">${step.status}</div>
                <div class="timeline-date">${step.date}</div>
            </div>
        </div>
    `).join('');
}

function copyTrackingNumber(trackingNumber) {
    navigator.clipboard.writeText(trackingNumber);
    showToast('Tracking number copied!', 'success');
}

function cancelOrder(orderId) {
    if (confirm('Are you sure you want to cancel this order?')) {
        const orderIndex = orders.findIndex(o => o.id === orderId);
        if (orderIndex !== -1 && orders[orderIndex].status === 'Processing') {
            orders[orderIndex].status = 'Cancelled';
            saveOrders();
            
            const pointsRefund = Math.floor(orders[orderIndex].total / 10);
            loyaltyPoints -= pointsRefund;
            savePoints();
            
            showOrders();
            showToast(`Order #${orderId} cancelled. ${pointsRefund} points refunded.`, 'info');
        } else {
            showToast('This order cannot be cancelled!', 'error');
        }
    }
}

function writeReview(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (order && order.status === 'Delivered') {
        const productsToReview = order.items;
        let currentProductIndex = 0;
        
        function showNextReview() {
            if (currentProductIndex >= productsToReview.length) {
                showToast('Thank you for your reviews!', 'success');
                return;
            }
            
            const product = productsToReview[currentProductIndex];
            const rating = prompt(`Rate ${product.name} (1-5 stars):`, '5');
            if (rating && rating >= 1 && rating <= 5) {
                const review = prompt(`Write a review for ${product.name}:`, 'Great product!');
                if (review) {
                    const mainProduct = products.find(p => p.name === product.name);
                    if (mainProduct) {
                        if (!mainProduct.reviews) mainProduct.reviews = [];
                        mainProduct.reviews.push({
                            userId: currentUser.id,
                            userName: currentUser.fullName,
                            rating: parseInt(rating),
                            text: review,
                            date: new Date().toLocaleDateString()
                        });
                        
                        const totalRating = mainProduct.reviews.reduce((sum, r) => sum + r.rating, 0);
                        mainProduct.rating = (totalRating / mainProduct.reviews.length).toFixed(1);
                        saveProducts();
                    }
                    showToast(`Review for ${product.name} submitted!`, 'success');
                }
            }
            currentProductIndex++;
            setTimeout(showNextReview, 500);
        }
        
        if (confirm(`Review ${productsToReview.length} product(s) from this order?`)) {
            showNextReview();
        }
    }
}

function trackOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (order && order.trackingNumber) {
        showToast(`Tracking #${order.trackingNumber}: Your order is ${order.status.toLowerCase()}`, 'info');
        
        const trackingInfo = `
            <div style="padding: 20px;">
                <h3>Order #${order.id} Tracking</h3>
                <p><strong>Tracking Number:</strong> ${order.trackingNumber}</p>
                <p><strong>Status:</strong> ${order.status}</p>
                <p><strong>Estimated Delivery:</strong> ${order.status === 'Shipped' ? '2-3 business days' : 'Processing'}</p>
                <div class="order-timeline" style="margin: 20px 0;">
                    ${generateOrderTimeline(order)}
                </div>
                <button onclick="closeModal(ordersModal)" class="submit-btn">Close</button>
            </div>
        `;
        
        const tempModal = document.createElement('div');
        tempModal.className = 'modal show';
        tempModal.innerHTML = `
            <div class="modal-content" style="max-width: 500px;">
                <div class="modal-header">
                    <h2><i class="fas fa-map-marked-alt"></i> Track Order</h2>
                    <button class="close-modal" onclick="this.closest('.modal').remove()">&times;</button>
                </div>
                ${trackingInfo}
            </div>
        `;
        document.body.appendChild(tempModal);
        
        tempModal.addEventListener('click', (e) => {
            if (e.target === tempModal) tempModal.remove();
        });
    } else {
        showToast('Tracking information not available yet!', 'warning');
    }
}

function saveProducts() {
    localStorage.setItem('kervshopifyProducts', JSON.stringify(products));
}

function loadProducts() {
    const savedProducts = localStorage.getItem('kervshopifyProducts');
    if (savedProducts) {
        const loadedProducts = JSON.parse(savedProducts);
        loadedProducts.forEach((loaded, index) => {
            if (products[index]) {
                products[index].reviews = loaded.reviews || [];
                products[index].rating = loaded.rating || products[index].rating;
            }
        });
    }
}

const originalShowOrders = showOrders;
showOrders = function() {
    if (!currentUser) {
        openModal(loginModal);
        return;
    }
    
    const ordersContent = document.getElementById('ordersContent');
    const userOrders = orders.filter(o => o.userId === currentUser.id);
    
    ordersContent.innerHTML = `
        <div class="order-filters">
            <button class="order-filter-btn active" data-status="all" onclick="filterOrders('all')">All Orders</button>
            <button class="order-filter-btn" data-status="processing" onclick="filterOrders('processing')">Processing</button>
            <button class="order-filter-btn" data-status="shipped" onclick="filterOrders('shipped')">Shipped</button>
            <button class="order-filter-btn" data-status="delivered" onclick="filterOrders('delivered')">Delivered</button>
            <button class="order-filter-btn" data-status="cancelled" onclick="filterOrders('cancelled')">Cancelled</button>
        </div>
        <div id="ordersList"></div>
    `;
    
    displayOrdersInModal(userOrders);
    openModal(ordersModal);
};

window.filterOrders = filterOrders;
window.copyTrackingNumber = copyTrackingNumber;
window.cancelOrder = cancelOrder;
window.writeReview = writeReview;
window.trackOrder = trackOrder;

window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.resetFilters = resetFilters;
window.closeModal = closeModal;
window.showOrders = showOrders;
window.addToCompare = addToCompare;
window.showComparison = showComparison;
window.copyReferralCode = copyReferralCode;
window.shareOnFacebook = shareOnFacebook;
window.shareOnTwitter = shareOnTwitter;
window.shareOnWhatsApp = shareOnWhatsApp;
window.copyShareLink = copyShareLink;

init();