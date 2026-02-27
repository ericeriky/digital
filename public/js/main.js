// ==========================================
// Ericky Digital World - Main JavaScript
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all functionality
    initNavigation();
    initProducts();
    initCart();
    initAnimations();
    initForms();
});

// ==========================================
// Navigation
// ==========================================
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    // Sticky navigation background
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Smooth scroll for nav links
    navLinksItems.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
            
            // Close mobile menu
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinksItems.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// ==========================================
// Products Loading
// ==========================================
async function initProducts() {
    try {
        const response = await fetch('/api/products');
        const products = await response.json();
        
        renderProducts(products);
    } catch (error) {
        console.error('Error loading products:', error);
        // Fallback to static products if API fails
        renderFallbackProducts();
    }
}

function renderProducts(products) {
    // Render Mobile Phones
    renderProductGrid('phones-grid', products.phones);
    
    // Render Laptops
    renderProductGrid('laptops-grid', products.laptops);
    
    // Render Desktops
    renderProductGrid('desktops-grid', products.desktops);
    
    // Render Gaming Consoles
    renderProductGrid('gaming-grid', products.gaming);
    
    // Render Headphones
    renderProductGrid('headphones-grid', products.headphones);
    
    // Render Accessories
    renderProductGrid('accessories-grid', products.accessories);
    
    // Render Collectibles
    renderProductGrid('collectibles-grid', products.collectibles);
}

function renderProductGrid(gridId, productList) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    
    grid.innerHTML = productList.map(product => `
        <div class="product-card" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" data-category="${product.category}">
            <span class="product-emoji">${product.image}</span>
            <div class="product-category-label">${product.category}</div>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">${product.price}</div>
            <div class="product-actions">
                <button class="add-to-cart" onclick="addToCart('${product.id}', '${product.name}', '${product.price}', '${product.image}')">
                    Add to Cart
                </button>
                <button class="wishlist-btn" onclick="addToWishlist('${product.id}')">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function renderFallbackProducts() {
    // Static fallback products if API is not available
    const fallbackProducts = {
        phones: [
            { id: 1, name: 'iPhone 15 Pro Max', price: '$1,199', image: '📱', category: 'Mobile Phones' },
            { id: 2, name: 'Samsung Galaxy S24 Ultra', price: '$1,299', image: '📱', category: 'Mobile Phones' },
            { id: 3, name: 'Google Pixel 8 Pro', price: '$999', image: '📱', category: 'Mobile Phones' },
            { id: 4, name: 'OnePlus 12', price: '$799', image: '📱', category: 'Mobile Phones' }
        ],
        laptops: [
            { id: 5, name: 'MacBook Pro 16" M3 Max', price: '$2,499', image: '💻', category: 'Laptops' },
            { id: 6, name: 'Dell XPS 15 OLED', price: '$1,899', image: '💻', category: 'Laptops' },
            { id: 7, name: 'HP Spectre x360', price: '$1,499', image: '💻', category: 'Laptops' },
            { id: 8, name: 'Lenovo ThinkPad X1 Carbon', price: '$1,699', image: '💻', category: 'Laptops' }
        ],
        desktops: [
            { id: 9, name: 'Alienware Aurora R15', price: '$2,999', image: '🖥️', category: 'Desktops' },
            { id: 10, name: 'iMac 24" M3', price: '$1,299', image: '🖥️', category: 'Desktops' },
            { id: 11, name: 'HP Omen 45L', price: '$2,199', image: '🖥️', category: 'Desktops' },
            { id: 12, name: 'Corsair One i500', price: '$3,499', image: '🖥️', category: 'Desktops' }
        ],
        gaming: [
            { id: 13, name: 'PlayStation 5 Slim', price: '$449', image: '🎮', category: 'Gaming Consoles' },
            { id: 14, name: 'Xbox Series X', price: '$499', image: '🎮', category: 'Gaming Consoles' },
            { id: 15, name: 'Nintendo Switch OLED', price: '$349', image: '🎮', category: 'Gaming Consoles' },
            { id: 16, name: 'Steam Deck OLED', price: '$549', image: '🎮', category: 'Gaming Consoles' }
        ],
        headphones: [
            { id: 17, name: 'Sony WH-1000XM5', price: '$399', image: '🎧', category: 'Sonic Bass Headphones' },
            { id: 18, name: 'Apple AirPods Max', price: '$549', image: '🎧', category: 'Sonic Bass Headphones' },
            { id: 19, name: 'Bose QC45', price: '$329', image: '🎧', category: 'Sonic Bass Headphones' },
            { id: 20, name: 'JBL Tune 770NC', price: '$129', image: '🎧', category: 'Sonic Bass Headphones' }
        ],
        accessories: [
            { id: 21, name: 'Logitech MX Master 3S', price: '$99', image: '🖱️', category: 'Accessories' },
            { id: 22, name: 'Keychron Q1 Pro', price: '$199', image: '⌨️', category: 'Accessories' },
            { id: 23, name: 'Samsung 49" Odyssey G9', price: '$1,299', image: '🖥️', category: 'Accessories' },
            { id: 24, name: 'Elgato Stream Deck', price: '$149', image: '🎛️', category: 'Accessories' }
        ],
        collectibles: [
            { id: 25, name: 'Retro Game Boy Classic', price: '$89', image: '🎮', category: 'Collectibles' },
            { id: 26, name: 'Limited Edition Console Case', price: '$149', image: '📦', category: 'Collectibles' },
            { id: 27, name: 'Vintage Tech Figurine Set', price: '$79', image: '🤖', category: 'Collectibles' },
            { id: 28, name: 'Neon LED Sign', price: '$59', image: '💡', category: 'Collectibles' }
        ]
    };
    
    renderProducts(fallbackProducts);
}

// ==========================================
// Cart Functionality
// ==========================================
let cart = [];

function initCart() {
    const cartBtn = document.querySelector('.cart-btn');
    const cartSidebar = document.querySelector('.cart-sidebar');
    const closeCart = document.querySelector('.close-cart');
    const cartOverlay = document.querySelector('.cart-overlay');

    // Open cart
    cartBtn.addEventListener('click', () => {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
    });

    // Close cart
    closeCart.addEventListener('click', closeCartFunction);
    cartOverlay.addEventListener('click', closeCartFunction);

    function closeCartFunction() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    }
}

function addToCart(id, name, price, image) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id,
            name,
            price,
            image,
            quantity: 1
        });
    }
    
    updateCartUI();
    showNotification(`Added "${name}" to cart!`);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateCartUI() {
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartCount = document.querySelector('.cart-count');
    const totalPrice = document.querySelector('.total-price');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Calculate total
    let total = 0;
    cart.forEach(item => {
        const priceNum = parseFloat(item.price.replace(/[^0-9.]/g, ''));
        total += priceNum * item.quantity;
    });
    
    // Update total price
    totalPrice.textContent = `$${total.toFixed(2)}`;
    
    // Render cart items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <span class="cart-item-image">${item.image}</span>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>${item.price} x ${item.quantity}</p>
                </div>
                <button class="remove-item" onclick="removeFromCart('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
        
        // Add custom styles for cart items
        const style = document.createElement('style');
        style.textContent = `
            .cart-item {
                display: flex;
                align-items: center;
                gap: 15px;
                padding: 15px;
                background: var(--dark-bg);
                border-radius: 10px;
                margin-bottom: 15px;
            }
            .cart-item-image {
                font-size: 2rem;
            }
            .cart-item-details {
                flex: 1;
            }
            .cart-item-details h4 {
                font-size: 0.9rem;
                margin-bottom: 5px;
            }
            .cart-item-details p {
                color: var(--primary);
                font-weight: 600;
            }
            .remove-item {
                background: transparent;
                border: none;
                color: #ff4444;
                cursor: pointer;
                font-size: 1.1rem;
                transition: transform 0.3s ease;
            }
            .remove-item:hover {
                transform: scale(1.2);
            }
        `;
        document.head.appendChild(style);
    }
}

function addToWishlist(id) {
    showNotification('Added to wishlist! ❤️');
}

// ==========================================
// Notifications
// ==========================================
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--dark-card);
            border: 1px solid var(--primary);
            padding: 15px 25px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            gap: 12px;
            z-index: 3000;
            animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
            box-shadow: var(--glow-primary);
        }
        .notification i {
            color: var(--primary);
            font-size: 1.2rem;
        }
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes fadeOut {
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ==========================================
// Animations
// ==========================================
function initAnimations() {
    // Scroll reveal animations
    const revealElements = document.querySelectorAll('.product-category, .service-card, .contact-item');
    
    const revealOnScroll = () => {
        revealElements.forEach((el, index) => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                el.style.animationDelay = `${index * 0.1}s`;
                el.classList.add('scroll-reveal');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check
    
    // Parallax effect for floating gadgets
    const gadgets = document.querySelectorAll('.gadget');
    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        
        gadgets.forEach((gadget, index) => {
            const speed = (index + 1) * 0.5;
            gadget.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    });
}

// ==========================================
// Form Handling
// ==========================================
function initForms() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Show success message
            showNotification('Message sent successfully! We\'ll get back to you soon.');
            
            // Reset form
            contactForm.reset();
        });
    }
}

// ==========================================
// Search Functionality
// ==========================================
const searchBtn = document.querySelector('.search-btn');

searchBtn.addEventListener('click', () => {
    const searchQuery = prompt('Search for products:');
    if (searchQuery) {
        // Search through products
        const products = document.querySelectorAll('.product-card');
        let found = false;
        
        products.forEach(product => {
            const name = product.dataset.name.toLowerCase();
            const category = product.dataset.category.toLowerCase();
            
            if (name.includes(searchQuery.toLowerCase()) || category.includes(searchQuery.toLowerCase())) {
                product.style.display = 'block';
                found = true;
            } else {
                product.style.display = 'none';
            }
        });
        
        if (!found) {
            showNotification('No products found matching your search.');
        } else {
            // Scroll to products section
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// ==========================================
// Category Filter
// ==========================================
function filterByCategory(category) {
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        if (category === 'all' || product.dataset.category.toLowerCase().includes(category.toLowerCase())) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// ==========================================
// Smooth Scroll for Category Navigation
// ==========================================
document.querySelectorAll('.category-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = item.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            const offsetTop = target.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// Quantity controls for cart (bonus feature)
// ==========================================
function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateCartUI();
        }
    }
}

// Make functions available globally
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.addToWishlist = addToWishlist;
window.updateQuantity = updateQuantity;
