const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Main route - serve the index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint for products (simulated)
app.get('/api/products', (req, res) => {
    const products = {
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
    res.json(products);
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Ericky Digital World server running at http://localhost:${PORT}`);
    console.log(`⚡ Level up your tech at Ericky Digital World!`);
});
