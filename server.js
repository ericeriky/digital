const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());

// In-memory product storage (for demo - would use database in production)
let products = {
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

// Admin credentials
const ADMIN_USER = 'Ericky';
const ADMIN_PASS = 'password1234';

// Session storage (simple in-memory)
let sessions = {};

// Helper to generate session token
function generateToken() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Auth middleware
function requireAuth(req, res, next) {
    const token = req.headers.authorization;
    if (token && sessions[token]) {
        req.session = sessions[token];
        next();
    } else {
        res.status(401).json({ error: 'Unauthorized' });
    }
}

// Main route - serve the index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Admin route
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// Login endpoint
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    
    if (username === ADMIN_USER && password === ADMIN_PASS) {
        const token = generateToken();
        sessions[token] = { username, loginTime: Date.now() };
        res.json({ success: true, token, username });
    } else {
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

// Logout endpoint
app.post('/api/logout', requireAuth, (req, res) => {
    const token = req.headers.authorization;
    delete sessions[token];
    res.json({ success: true });
});

// API endpoint for products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Get all products as flat array
app.get('/api/products/all', (req, res) => {
    const allProducts = [];
    Object.keys(products).forEach(category => {
        products[category].forEach(product => {
            allProducts.push({ ...product, category });
        });
    });
    res.json(allProducts);
});

// Add product (protected)
app.post('/api/products', requireAuth, (req, res) => {
    const { name, price, image, category } = req.body;
    
    if (!name || !price || !category) {
        return res.status(400).json({ error: 'Name, price, and category are required' });
    }
    
    // Validate category exists
    if (!products[category]) {
        return res.status(400).json({ error: 'Invalid category' });
    }
    
    // Generate new ID
    const allIds = Object.values(products).flat().map(p => p.id);
    const newId = allIds.length > 0 ? Math.max(...allIds) + 1 : 1;
    
    const newProduct = {
        id: newId,
        name,
        price,
        image: image || '📦',
        category: products[category][0]?.category || category
    };
    
    products[category].push(newProduct);
    res.json({ success: true, product: newProduct });
});

// Update product (protected)
app.put('/api/products/:id', requireAuth, (req, res) => {
    const productId = parseInt(req.params.id);
    const { name, price, image, category } = req.body;
    
    let found = false;
    for (const cat in products) {
        const index = products[cat].findIndex(p => p.id === productId);
        if (index !== -1) {
            if (name) products[cat][index].name = name;
            if (price) products[cat][index].price = price;
            if (image) products[cat][index].image = image;
            if (category && products[category]) {
                // Move to new category
                const product = products[cat].splice(index, 1)[0];
                product.category = products[category][0]?.category || category;
                products[category].push(product);
            }
            found = true;
            break;
        }
    }
    
    if (found) {
        res.json({ success: true });
    } else {
        res.status(404).json({ error: 'Product not found' });
    }
});

// Delete product (protected)
app.delete('/api/products/:id', requireAuth, (req, res) => {
    const productId = parseInt(req.params.id);
    
    for (const cat in products) {
        const index = products[cat].findIndex(p => p.id === productId);
        if (index !== -1) {
            products[cat].splice(index, 1);
            return res.json({ success: true });
        }
    }
    
    res.status(404).json({ error: 'Product not found' });
});

// Get categories
app.get('/api/categories', (req, res) => {
    const categories = Object.keys(products).map(key => ({
        key,
        name: products[key][0]?.category || key
    }));
    res.json(categories);
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Ericky Digital World server running at http://localhost:${PORT}`);
    console.log(`⚡ Level up your tech at Ericky Digital World!`);
    console.log(`🔐 Admin panel available at http://localhost:${PORT}/admin`);
});
