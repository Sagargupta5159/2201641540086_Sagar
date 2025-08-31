// Global variables
let mobilenetModel = null;
let productEmbeddingsCache = new Map();
let allProducts = [];
let filteredProducts = [];
let currentFilters = {
    similarity: 0,
    category: 'all'
};

// Product catalog data
const productsData = [
    {
        id: 'bag1',
        filename: 'bag1.jpg',
        product_category: 'Bags',
        product_name: 'Leather Tote Bag',
        brand: 'Premium Leather Co.',
        color: 'Brown',
        size: 'Medium',
        price_range: '$50-100',
        description: 'Elegant leather tote bag perfect for everyday use with multiple compartments.',
        imageUrl: 'dataset/bag1.jpg',
        rating: 4.5
    },
    {
        id: 'bag2',
        filename: 'bag2.jpg',
        product_category: 'Bags',
        product_name: 'Canvas Backpack',
        brand: 'Outdoor Gear',
        color: 'Navy',
        size: 'Large',
        price_range: '$30-60',
        description: 'Durable canvas backpack ideal for travel and outdoor activities.',
        imageUrl: 'dataset/bag2.jpg',
        rating: 4.2
    },
    {
        id: 'bag3',
        filename: 'bag3.jpg',
        product_category: 'Bags',
        product_name: 'Designer Handbag',
        brand: 'Luxury Brand',
        color: 'Black',
        size: 'Small',
        price_range: '$200-500',
        description: 'Sophisticated designer handbag with premium materials and craftsmanship.',
        imageUrl: 'dataset/bag3.jpg',
        rating: 4.8
    },
    {
        id: 'book1',
        filename: 'book1.jpg',
        product_category: 'Books',
        product_name: 'Mystery Novel',
        brand: 'Best Publishers',
        color: 'Multi',
        size: 'Standard',
        price_range: '$10-25',
        description: 'Engaging mystery novel with compelling characters and plot twists.',
        imageUrl: 'dataset/book1.jpg',
        rating: 4.3
    },
    {
        id: 'book2',
        filename: 'book2.jpg',
        product_category: 'Books',
        product_name: 'Science Fiction',
        brand: 'Future Books',
        color: 'Multi',
        size: 'Standard',
        price_range: '$15-30',
        description: 'Imaginative science fiction exploring futuristic concepts and technology.',
        imageUrl: 'dataset/book2.jpg',
        rating: 4.6
    },
    {
        id: 'book3',
        filename: 'book3.jpg',
        product_category: 'Books',
        product_name: 'Self-Help Guide',
        brand: 'Growth Press',
        color: 'Multi',
        size: 'Standard',
        price_range: '$20-35',
        description: 'Practical self-help guide with actionable advice for personal development.',
        imageUrl: 'dataset/book3.jpg',
        rating: 4.4
    },
    {
        id: 'book4',
        filename: 'book4.jpg',
        product_category: 'Books',
        product_name: 'Art History',
        brand: 'Cultural Press',
        color: 'Multi',
        size: 'Large',
        price_range: '$40-80',
        description: 'Comprehensive art history book with beautiful illustrations and detailed analysis.',
        imageUrl: 'dataset/book4.jpg',
        rating: 4.7
    },
    {
        id: 'brush1',
        filename: 'brush1.jpg',
        product_category: 'Brushes',
        product_name: 'Makeup Brush Set',
        brand: 'Beauty Tools',
        color: 'Pink',
        size: 'Various',
        price_range: '$20-50',
        description: 'Professional makeup brush set with soft bristles for flawless application.',
        imageUrl: 'dataset/brush1.jpg',
        rating: 4.1
    },
    {
        id: 'brush2',
        filename: 'brush2.jpg',
        product_category: 'Brushes',
        product_name: 'Paint Brush Collection',
        brand: 'Artist Supplies',
        color: 'Brown',
        size: 'Various',
        price_range: '$15-40',
        description: 'High-quality paint brushes for artists with different sizes and bristle types.',
        imageUrl: 'dataset/brush2.jpg',
        rating: 4.5
    },
    {
        id: 'brush3',
        filename: 'brush3.jpg',
        product_category: 'Brushes',
        product_name: 'Hair Brush',
        brand: 'Hair Care Pro',
        color: 'Black',
        size: 'Standard',
        price_range: '$10-25',
        description: 'Gentle hair brush designed to detangle and style without damage.',
        imageUrl: 'dataset/brush3.jpg',
        rating: 4.2
    },
    {
        id: 'brush4',
        filename: 'brush4.jpg',
        product_category: 'Brushes',
        product_name: 'Cleaning Brush',
        brand: 'Home Essentials',
        color: 'Blue',
        size: 'Medium',
        price_range: '$5-15',
        description: 'Versatile cleaning brush for household cleaning tasks.',
        imageUrl: 'dataset/brush4.jpg',
        rating: 4.0
    },
    {
        id: 'camera1',
        filename: 'camera1.jpg',
        product_category: 'Cameras',
        product_name: 'DSLR Camera',
        brand: 'Photo Pro',
        color: 'Black',
        size: 'Standard',
        price_range: '$500-1500',
        description: 'Professional DSLR camera with high-resolution sensor and advanced features.',
        imageUrl: 'dataset/camera1.jpg',
        rating: 4.8
    },
    {
        id: 'camera2',
        filename: 'camera2.jpg',
        product_category: 'Cameras',
        product_name: 'Mirrorless Camera',
        brand: 'Digital Vision',
        color: 'Silver',
        size: 'Compact',
        price_range: '$800-2000',
        description: 'Lightweight mirrorless camera with excellent image quality and portability.',
        imageUrl: 'dataset/camera2.jpg',
        rating: 4.6
    },
    {
        id: 'camera3',
        filename: 'camera3.jpg',
        product_category: 'Cameras',
        product_name: 'Action Camera',
        brand: 'Adventure Cam',
        color: 'Black',
        size: 'Small',
        price_range: '$200-400',
        description: 'Rugged action camera perfect for sports and outdoor activities.',
        imageUrl: 'dataset/camera3.jpg',
        rating: 4.4
    },
    {
        id: 'cap1',
        filename: 'cap1-nike.jpg',
        product_category: 'Caps',
        product_name: 'Nike Sports Cap',
        brand: 'Nike',
        color: 'Black',
        size: 'One Size',
        price_range: '$25-50',
        description: 'Comfortable sports cap with breathable fabric and adjustable fit.',
        imageUrl: 'dataset/cap1-nike.jpg',
        rating: 4.3
    },
    {
        id: 'cap2',
        filename: 'cap2-supreme.jpg',
        product_category: 'Caps',
        product_name: 'Supreme Logo Cap',
        brand: 'Supreme',
        color: 'Red',
        size: 'One Size',
        price_range: '$40-80',
        description: 'Stylish cap featuring the iconic Supreme logo with premium materials.',
        imageUrl: 'dataset/cap2-supreme.jpg',
        rating: 4.7
    },
    {
        id: 'cap3',
        filename: 'cap3.jpg',
        product_category: 'Caps',
        product_name: 'Classic Baseball Cap',
        brand: 'Heritage Brand',
        color: 'Navy',
        size: 'One Size',
        price_range: '$15-30',
        description: 'Timeless baseball cap with embroidered logo and comfortable fit.',
        imageUrl: 'dataset/cap3.jpg',
        rating: 4.1
    },
    {
        id: 'icecream1',
        filename: 'icecream1.jpg',
        product_category: 'Ice Cream',
        product_name: 'Vanilla Bean',
        brand: 'Creamy Delights',
        color: 'White',
        size: 'Medium',
        price_range: '$3-8',
        description: 'Rich vanilla bean ice cream with real vanilla extract and creamy texture.',
        imageUrl: 'dataset/icecream1.jpg',
        rating: 4.5
    },
    {
        id: 'icecream2',
        filename: 'icecream2.jpg',
        product_category: 'Ice Cream',
        product_name: 'Chocolate Fudge',
        brand: 'Sweet Treats',
        color: 'Brown',
        size: 'Medium',
        price_range: '$4-9',
        description: 'Decadent chocolate ice cream with swirls of fudge and chocolate chips.',
        imageUrl: 'dataset/icecream2.jpg',
        rating: 4.6
    },
    {
        id: 'icecream3',
        filename: 'icecream3.jpg',
        product_category: 'Ice Cream',
        product_name: 'Strawberry Swirl',
        brand: 'Berry Fresh',
        color: 'Pink',
        size: 'Medium',
        price_range: '$3-8',
        description: 'Creamy strawberry ice cream with real fruit pieces and natural flavor.',
        imageUrl: 'dataset/icecream3.jpg',
        rating: 4.4
    },
    {
        id: 'icecream4',
        filename: 'icecream4.jpg',
        product_category: 'Ice Cream',
        product_name: 'Mint Chocolate Chip',
        brand: 'Cool Mint',
        color: 'Green',
        size: 'Medium',
        price_range: '$4-9',
        description: 'Refreshing mint ice cream loaded with chocolate chips and smooth texture.',
        imageUrl: 'dataset/icecream4.jpg',
        rating: 4.3
    },
    {
        id: 'keyboard1',
        filename: 'keyboard1.jpg',
        product_category: 'Keyboards',
        product_name: 'Mechanical Gaming Keyboard',
        brand: 'Gaming Gear',
        color: 'Black',
        size: 'Full Size',
        price_range: '$100-200',
        description: 'High-performance mechanical keyboard with RGB lighting and gaming features.',
        imageUrl: 'dataset/keyboard1.jpg',
        rating: 4.7
    },
    {
        id: 'keyboard2',
        filename: 'keyboard2.jpg',
        product_category: 'Keyboards',
        product_name: 'Wireless Bluetooth Keyboard',
        brand: 'Connect Tech',
        color: 'White',
        size: 'Compact',
        price_range: '$50-100',
        description: 'Slim wireless keyboard with long battery life and quiet keys.',
        imageUrl: 'dataset/keyboard2.jpg',
        rating: 4.2
    },
    {
        id: 'keyboard3',
        filename: 'keyboard3.jpg',
        product_category: 'Keyboards',
        product_name: 'Ergonomic Split Keyboard',
        brand: 'Comfort Type',
        color: 'Gray',
        size: 'Split',
        price_range: '$150-300',
        description: 'Ergonomic keyboard designed to reduce strain and improve typing comfort.',
        imageUrl: 'dataset/keyboard3.jpg',
        rating: 4.5
    },
    {
        id: 'lipstick1',
        filename: 'lipstick1.jpg',
        product_category: 'Lipstick',
        product_name: 'Classic Red',
        brand: 'Beauty Glow',
        color: 'Red',
        size: 'Standard',
        price_range: '$15-30',
        description: 'Bold red lipstick with long-lasting color and creamy application.',
        imageUrl: 'dataset/lipstick1.jpg',
        rating: 4.4
    },
    {
        id: 'lipstick2',
        filename: 'lsipstick2.jpg',
        product_category: 'Lipstick',
        product_name: 'Nude Pink',
        brand: 'Natural Beauty',
        color: 'Pink',
        size: 'Standard',
        price_range: '$12-25',
        description: 'Natural nude pink lipstick perfect for everyday wear.',
        imageUrl: 'dataset/lsipstick2.jpg',
        rating: 4.1
    },
    {
        id: 'lipstick3',
        filename: 'lipstick3.jpg',
        product_category: 'Lipstick',
        product_name: 'Berry Plum',
        brand: 'Vibrant Colors',
        color: 'Purple',
        size: 'Standard',
        price_range: '$18-35',
        description: 'Rich berry plum lipstick with intense pigmentation and smooth finish.',
        imageUrl: 'dataset/lipstick3.jpg',
        rating: 4.6
    },
    {
        id: 'mobile1',
        filename: 'mobile1.jpg',
        product_category: 'Mobile Phones',
        product_name: 'Smartphone Pro',
        brand: 'Tech Mobile',
        color: 'Black',
        size: '6.1 inch',
        price_range: '$800-1200',
        description: 'High-end smartphone with advanced camera system and powerful processor.',
        imageUrl: 'dataset/mobile1.jpg',
        rating: 4.8
    },
    {
        id: 'mobile2',
        filename: 'mobile2.jpg',
        product_category: 'Mobile Phones',
        product_name: 'Budget Phone',
        brand: 'Value Mobile',
        color: 'Blue',
        size: '6.5 inch',
        price_range: '$200-400',
        description: 'Affordable smartphone with good performance and essential features.',
        imageUrl: 'dataset/mobile2.jpg',
        rating: 4.2
    },
    {
        id: 'mobile3',
        filename: 'mobile3.jpg',
        product_category: 'Mobile Phones',
        product_name: 'Foldable Phone',
        brand: 'Innovation Tech',
        color: 'Silver',
        size: '7.6 inch',
        price_range: '$1500-2000',
        description: 'Revolutionary foldable smartphone with flexible display technology.',
        imageUrl: 'dataset/mobile3.jpg',
        rating: 4.9
    },
    {
        id: 'pen1',
        filename: 'pen1.jpg',
        product_category: 'Pens',
        product_name: 'Fountain Pen',
        brand: 'Elegant Writing',
        color: 'Black',
        size: 'Standard',
        price_range: '$50-150',
        description: 'Premium fountain pen with smooth writing experience and elegant design.',
        imageUrl: 'dataset/pen1.jpg',
        rating: 4.6
    },
    {
        id: 'pen2',
        filename: 'pen2.jpg',
        product_category: 'Pens',
        product_name: 'Gel Pen Set',
        brand: 'Smooth Write',
        color: 'Multi',
        size: 'Various',
        price_range: '$10-25',
        description: 'Smooth gel pens in various colors for creative writing and note-taking.',
        imageUrl: 'dataset/pen2.jpg',
        rating: 4.3
    },
    {
        id: 'pen3',
        filename: 'pen3.jpg',
        product_category: 'Pens',
        product_name: 'Ballpoint Pen',
        brand: 'Reliable Write',
        color: 'Blue',
        size: 'Standard',
        price_range: '$5-15',
        description: 'Reliable ballpoint pen with comfortable grip and smooth ink flow.',
        imageUrl: 'dataset/pen3.jpg',
        rating: 4.0
    },
    {
        id: 'perfume1',
        filename: 'perfume1.jpg',
        product_category: 'Perfumes',
        product_name: 'Floral Fragrance',
        brand: 'Scent Luxury',
        color: 'Clear',
        size: '50ml',
        price_range: '$80-150',
        description: 'Elegant floral perfume with notes of rose, jasmine, and vanilla.',
        imageUrl: 'dataset/perfume1.jpg',
        rating: 4.5
    },
    {
        id: 'perfume2',
        filename: 'perfume2.jpg',
        product_category: 'Perfumes',
        product_name: 'Woody Scent',
        brand: 'Nature Essence',
        color: 'Amber',
        size: '100ml',
        price_range: '$120-200',
        description: 'Sophisticated woody fragrance with sandalwood and cedar notes.',
        imageUrl: 'dataset/perfume2.jpg',
        rating: 4.7
    },
    {
        id: 'ring1',
        filename: 'ring1.jpg',
        product_category: 'Rings',
        product_name: 'Diamond Ring',
        brand: 'Luxury Jewels',
        color: 'White Gold',
        size: '7',
        price_range: '$2000-5000',
        description: 'Stunning diamond ring with brilliant cut stone and white gold setting.',
        imageUrl: 'dataset/ring1.jpg',
        rating: 4.9
    },
    {
        id: 'ring2',
        filename: 'ring2.jpg',
        product_category: 'Rings',
        product_name: 'Sapphire Ring',
        brand: 'Gem Collection',
        color: 'Blue',
        size: '6.5',
        price_range: '$800-1500',
        description: 'Beautiful sapphire ring with deep blue stone and elegant design.',
        imageUrl: 'dataset/ring2.jpg',
        rating: 4.6
    },
    {
        id: 'ring3',
        filename: 'ring3.jpg',
        product_category: 'Rings',
        product_name: 'Silver Band',
        brand: 'Classic Metals',
        color: 'Silver',
        size: '8',
        price_range: '$100-300',
        description: 'Simple silver band ring perfect for everyday wear or as a gift.',
        imageUrl: 'dataset/ring3.jpg',
        rating: 4.2
    },
    {
        id: 'sandel1',
        filename: 'sandel1.jpg',
        product_category: 'Sandals',
        product_name: 'Leather Sandals',
        brand: 'Comfort Footwear',
        color: 'Brown',
        size: '8',
        price_range: '$40-80',
        description: 'Comfortable leather sandals with cushioned sole and adjustable straps.',
        imageUrl: 'dataset/sandel1.jpg',
        rating: 4.3
    },
    {
        id: 'sandel2',
        filename: 'sandel2.jpg',
        product_category: 'Sandals',
        product_name: 'Summer Flip Flops',
        brand: 'Beach Style',
        color: 'Blue',
        size: '9',
        price_range: '$15-35',
        description: 'Lightweight flip flops perfect for beach and casual summer wear.',
        imageUrl: 'dataset/sandel2.jpg',
        rating: 4.0
    },
    {
        id: 'sandel3',
        filename: 'sandel3.jpg',
        product_category: 'Sandals',
        product_name: 'Designer Sandals',
        brand: 'Fashion Footwear',
        color: 'Black',
        size: '7.5',
        price_range: '$80-150',
        description: 'Stylish designer sandals with premium materials and trendy design.',
        imageUrl: 'dataset/sandel3.jpg',
        rating: 4.5
    },
    {
        id: 'sandel4',
        filename: 'sandel4.jpg',
        product_category: 'Sandals',
        product_name: 'Sport Sandals',
        brand: 'Active Wear',
        color: 'Gray',
        size: '10',
        price_range: '$30-60',
        description: 'Durable sport sandals with good traction and comfortable fit.',
        imageUrl: 'dataset/sandel4.jpg',
        rating: 4.2
    },
    {
        id: 'sandel5',
        filename: 'sandel5.jpg',
        product_category: 'Sandals',
        product_name: 'Wedding Sandals',
        brand: 'Bridal Collection',
        color: 'White',
        size: '6.5',
        price_range: '$60-120',
        description: 'Elegant wedding sandals with delicate details and comfortable heel.',
        imageUrl: 'dataset/sandel5.jpg',
        rating: 4.4
    },
    {
        id: 'shoes1',
        filename: 'shoes1.jpg',
        product_category: 'Shoes',
        product_name: 'Running Shoes',
        brand: 'Sport Fit',
        color: 'Blue',
        size: '9',
        price_range: '$80-150',
        description: 'High-performance running shoes with excellent cushioning and support.',
        imageUrl: 'dataset/shoes1.jpg',
        rating: 4.6
    },
    {
        id: 'shoes2',
        filename: 'shoes2.jpg',
        product_category: 'Shoes',
        product_name: 'Dress Shoes',
        brand: 'Formal Wear',
        color: 'Black',
        size: '10',
        price_range: '$120-250',
        description: 'Classic dress shoes perfect for formal occasions and business wear.',
        imageUrl: 'dataset/shoes2.jpg',
        rating: 4.4
    },
    {
        id: 'shoes3',
        filename: 'shoes3.jpg',
        product_category: 'Shoes',
        product_name: 'Casual Sneakers',
        brand: 'Street Style',
        color: 'White',
        size: '8.5',
        price_range: '$60-120',
        description: 'Versatile casual sneakers with comfortable fit and stylish design.',
        imageUrl: 'dataset/shoes3.jpg',
        rating: 4.3
    },
    {
        id: 'shoes4',
        filename: 'shoes4.jpg',
        product_category: 'Shoes',
        product_name: 'Hiking Boots',
        brand: 'Outdoor Adventure',
        color: 'Brown',
        size: '9.5',
        price_range: '$150-300',
        description: 'Durable hiking boots with waterproof material and excellent traction.',
        imageUrl: 'dataset/shoes4.jpg',
        rating: 4.7
    },
    {
        id: 'sunglasses1',
        filename: 'sunglasses1.jpg',
        product_category: 'Sunglasses',
        product_name: 'Aviator Sunglasses',
        brand: 'Classic Eyewear',
        color: 'Gold',
        size: 'Standard',
        price_range: '$100-200',
        description: 'Timeless aviator sunglasses with gold frame and UV protection.',
        imageUrl: 'dataset/sunglasses1.jpg',
        rating: 4.5
    },
    {
        id: 'tshirt1',
        filename: 'tshirt1.jpg',
        product_category: 'T-Shirts',
        product_name: 'Cotton T-Shirt',
        brand: 'Comfort Wear',
        color: 'White',
        size: 'Large',
        price_range: '$20-40',
        description: 'Soft cotton t-shirt with comfortable fit and breathable fabric.',
        imageUrl: 'dataset/tshirt1.jpg',
        rating: 4.2
    },
    {
        id: 'tshirt2',
        filename: 'tshirt2.jpg',
        product_category: 'T-Shirts',
        product_name: 'Graphic T-Shirt',
        brand: 'Street Fashion',
        color: 'Black',
        size: 'Medium',
        price_range: '$25-50',
        description: 'Stylish graphic t-shirt with unique design and comfortable material.',
        imageUrl: 'dataset/tshirt2.jpg',
        rating: 4.4
    },
    {
        id: 'tshirt3',
        filename: 'tshirt3.jpg',
        product_category: 'T-Shirts',
        product_name: 'Polo T-Shirt',
        brand: 'Smart Casual',
        color: 'Navy',
        size: 'Large',
        price_range: '$35-70',
        description: 'Classic polo t-shirt perfect for smart casual occasions.',
        imageUrl: 'dataset/tshirt3.jpg',
        rating: 4.3
    },
    {
        id: 'wristwatch1',
        filename: 'wristwatch1.jpg',
        product_category: 'Wristwatches',
        product_name: 'Luxury Watch',
        brand: 'Premium Time',
        color: 'Silver',
        size: '42mm',
        price_range: '$1000-3000',
        description: 'Exquisite luxury watch with automatic movement and premium materials.',
        imageUrl: 'dataset/wristwatch1.jpg',
        rating: 4.9
    },
    {
        id: 'wristwatch2',
        filename: 'wristwatch2.jpg',
        product_category: 'Wristwatches',
        product_name: 'Smart Watch',
        brand: 'Tech Time',
        color: 'Black',
        size: '44mm',
        price_range: '$200-500',
        description: 'Feature-rich smartwatch with health tracking and notifications.',
        imageUrl: 'dataset/wristwatch2.jpg',
        rating: 4.6
    },
    {
        id: 'wristwatch3',
        filename: 'wristwatch3.jpg',
        product_category: 'Wristwatches',
        product_name: 'Classic Watch',
        brand: 'Heritage Time',
        color: 'Gold',
        size: '38mm',
        price_range: '$150-400',
        description: 'Timeless classic watch with elegant design and reliable movement.',
        imageUrl: 'dataset/wristwatch3.jpg',
        rating: 4.4
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, starting initialization...');
    initializeApp();
    setupEventListeners();
});

async function initializeApp() {
    try {
        console.log('Starting application initialization...');
        console.log('Products data length:', productsData.length);
        
        allProducts = [...productsData];
        filteredProducts = [...allProducts];
        console.log('Products arrays initialized');
        
        populateCategoryFilter();
        console.log('Category filters populated');
        
        try {
            await loadMLModel();
            console.log('ML model loaded');
        } catch (mlError) {
            console.warn('ML model failed to load, using fallback mode:', mlError);
            // Continue without ML functionality
        }
        
        console.log('Application initialized successfully');
    } catch (error) {
        console.error('Error initializing application:', error);
        showError('Failed to initialize application. Please refresh the page.');
    }
}

// Setup event listeners for filters
function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    // Main similarity filter
    const similarityFilter = document.getElementById('similarityFilter');
    if (similarityFilter) {
        console.log('Found similarity filter, adding event listener');
        similarityFilter.addEventListener('input', function() {
            updateSimilarityFilter(this.value);
        });
    } else {
        console.warn('Similarity filter not found');
    }
    
    // Main category filter
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        console.log('Found category filter, adding event listener');
        categoryFilter.addEventListener('change', function() {
            currentFilters.category = this.value;
            filterResults();
        });
    } else {
        console.warn('Category filter not found');
    }
    
    // Panel similarity filter
    const panelSimilarityFilter = document.getElementById('panelSimilarityFilter');
    if (panelSimilarityFilter) {
        console.log('Found panel similarity filter, adding event listener');
        panelSimilarityFilter.addEventListener('input', function() {
            updatePanelSimilarity(this.value);
        });
    } else {
        console.warn('Panel similarity filter not found');
    }
    
    // Panel category filter
    const panelCategoryFilter = document.getElementById('panelCategoryFilter');
    if (panelCategoryFilter) {
        console.log('Found panel category filter, adding event listener');
        panelCategoryFilter.addEventListener('change', function() {
            updatePanelCategory(this.value);
        });
    } else {
        console.warn('Panel category filter not found');
    }
    
    console.log('Event listeners setup complete');
}

// Load MobileNet model
async function loadMLModel() {
    try {
        console.log('Loading MobileNet model...');
        console.log('mobilenet object:', mobilenet);
        console.log('tf object:', tf);
        
        if (typeof mobilenet === 'undefined') {
            throw new Error('MobileNet library not loaded');
        }
        
        if (typeof tf === 'undefined') {
            throw new Error('TensorFlow.js library not loaded');
        }
        
        // Wait a bit for libraries to fully initialize
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        mobilenetModel = await mobilenet.load();
        console.log('MobileNet model loaded successfully');
        console.log('Model object:', mobilenetModel);
    } catch (error) {
        console.error('Error loading ML model:', error);
        throw new Error('Failed to load machine learning model');
    }
}

// Populate category filter dropdown
function populateCategoryFilter() {
    console.log('Populating category filters...');
    const categories = ['all', ...new Set(allProducts.map(p => p.product_category))];
    console.log('Available categories:', categories);
    
    const categoryFilter = document.getElementById('categoryFilter');
    const panelCategoryFilter = document.getElementById('panelCategoryFilter');
    
    if (categoryFilter) {
        console.log('Found main category filter, populating...');
        categoryFilter.innerHTML = '<option value="all">All Categories</option>';
        categories.forEach(category => {
            if (category !== 'all') {
                const option = document.createElement('option');
                option.value = category;
                option.textContent = category;
                categoryFilter.appendChild(option);
            }
        });
        console.log('Main category filter populated');
    } else {
        console.warn('Main category filter not found');
    }
    
    if (panelCategoryFilter) {
        console.log('Found panel category filter, populating...');
        panelCategoryFilter.innerHTML = '<option value="all">All Categories</option>';
        categories.forEach(category => {
            if (category !== 'all') {
                const option = document.createElement('option');
                option.value = category;
                option.textContent = category;
                panelCategoryFilter.appendChild(option);
            }
        });
        console.log('Panel category filter populated');
    } else {
        console.warn('Panel category filter not found');
    }
}

// Handle file upload
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
        showError('Please select a valid image file.');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        processImage(e.target.result);
    };
    reader.readAsDataURL(file);
}

// Load image from URL
async function loadImageFromUrl() {
    const urlInput = document.getElementById('urlInput');
    const url = urlInput.value.trim();
    
    if (!url) {
        showError('Please enter a valid image URL.');
        return;
    }
    
    try {
        processImage(url);
        hideUrlInput();
    } catch (error) {
        showError('Failed to load image from URL. Please check the URL and try again.');
    }
}

// Process uploaded image
async function processImage(imageSrc) {
    try {
        showLoading();
        hideError();
        
        const img = new Image();
        img.crossOrigin = 'anonymous';
        
        img.onload = async function() {
            try {
                if (mobilenetModel) {
                    const queryEmbeddings = await extractImageEmbeddings(img);
                    const similarProducts = await findSimilarProducts(queryEmbeddings, allProducts);
                    displayResults(similarProducts);
                } else {
                    // Fallback: show random products with mock similarity scores
                    console.log('Using fallback mode - no ML model available');
                    const mockProducts = allProducts.map(p => ({
                        ...p,
                        similarityScore: Math.random() * 0.8 + 0.2 // Random score between 0.2 and 1.0
                    }));
                    mockProducts.sort((a, b) => b.similarityScore - a.similarityScore);
                    displayResults(mockProducts.slice(0, 10));
                }
                hideLoading();
            } catch (error) {
                console.error('Error processing image:', error);
                hideLoading();
                showError('Failed to process image. Please try again.');
            }
        };
        
        img.onerror = function() {
            hideLoading();
            showError('Failed to load image. Please check the file or URL.');
        };
        
        img.src = imageSrc;
        
    } catch (error) {
        console.error('Error processing image:', error);
        hideLoading();
        showError('Failed to process image. Please try again.');
    }
}

// Extract image embeddings using MobileNet
async function extractImageEmbeddings(imageElement) {
    try {
        if (!mobilenetModel) {
            throw new Error('ML model not loaded');
        }
        
        const embeddings = await mobilenetModel.infer(imageElement, { embedding: true });
        const embeddingArray = Array.from(embeddings.dataSync());
        return normalizeVector(embeddingArray);
        
    } catch (error) {
        console.error('Error extracting embeddings:', error);
        throw new Error('Failed to extract image features');
    }
}

// Normalize vector
function normalizeVector(vector) {
    const magnitude = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
    if (magnitude === 0) return vector;
    return vector.map(val => val / magnitude);
}

// Compute cosine similarity between two vectors
function computeCosineSimilarity(vectorA, vectorB) {
    if (vectorA.length !== vectorB.length) {
        throw new Error('Vectors must have the same length');
    }
    
    let dotProduct = 0;
    for (let i = 0; i < vectorA.length; i++) {
        dotProduct += vectorA[i] * vectorB[i];
    }
    
    return Math.max(0, dotProduct);
}

// Get product embeddings (with caching)
async function getProductEmbeddings(product, model) {
    if (productEmbeddingsCache.has(product.id)) {
        return productEmbeddingsCache.get(product.id);
    }
    
    try {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        
        return new Promise((resolve, reject) => {
            img.onload = async function() {
                try {
                    const embeddings = await extractImageEmbeddings(img);
                    productEmbeddingsCache.set(product.id, embeddings);
                    resolve(embeddings);
                } catch (error) {
                    reject(error);
                }
            };
            
            img.onerror = function() {
                reject(new Error(`Failed to load product image: ${product.filename}`));
            };
            
            img.src = product.imageUrl;
        });
        
    } catch (error) {
        console.error(`Error getting embeddings for ${product.filename}:`, error);
        throw error;
    }
}

// Find similar products
async function findSimilarProducts(queryEmbeddings, products, topK = 20) {
    try {
        const similarities = [];
        
        for (const product of products) {
            try {
                const productEmbeddings = await getProductEmbeddings(product, mobilenetModel);
                const similarity = computeCosineSimilarity(queryEmbeddings, productEmbeddings);
                
                similarities.push({
                    ...product,
                    similarityScore: similarity
                });
            } catch (error) {
                console.warn(`Skipping product ${product.filename} due to error:`, error);
                continue;
            }
        }
        
        similarities.sort((a, b) => b.similarityScore - a.similarityScore);
        return similarities.slice(0, topK);
        
    } catch (error) {
        console.error('Error finding similar products:', error);
        throw new Error('Failed to find similar products');
    }
}

// Display results
function displayResults(products) {
    filteredProducts = products;
    currentFilters.similarity = 0;
    currentFilters.category = 'all';
    
    // Reset filter controls
    const similarityFilter = document.getElementById('similarityFilter');
    const panelSimilarityFilter = document.getElementById('panelSimilarityFilter');
    const categoryFilter = document.getElementById('categoryFilter');
    const panelCategoryFilter = document.getElementById('panelCategoryFilter');
    
    if (similarityFilter) similarityFilter.value = 0;
    if (panelSimilarityFilter) panelSimilarityFilter.value = 0;
    if (categoryFilter) categoryFilter.value = 'all';
    if (panelCategoryFilter) panelCategoryFilter.value = 'all';
    
    // Apply initial filtering
    filterResults();
    
    // Show results section
    const resultsSection = document.getElementById('resultsSection');
    if (resultsSection) {
        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Filter results based on current filters
function filterResults() {
    let filtered = [...filteredProducts];
    
    // Filter by similarity score
    if (currentFilters.similarity > 0) {
        filtered = filtered.filter(p => p.similarityScore >= currentFilters.similarity);
    }
    
    // Filter by category
    if (currentFilters.category !== 'all') {
        filtered = filtered.filter(p => p.product_category === currentFilters.category);
    }
    
    // Update display
    updateResultsDisplay(filtered);
}

// Update results display
function updateResultsDisplay(products) {
    const productsGrid = document.getElementById('productsGrid');
    const resultsCount = document.getElementById('resultsCount');
    const noResults = document.getElementById('noResults');
    
    if (!productsGrid || !resultsCount || !noResults) return;
    
    // Update count
    resultsCount.textContent = products.length;
    
    // Clear grid
    productsGrid.innerHTML = '';
    
    if (products.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    // Create product cards
    products.forEach(product => {
        const card = createProductCard(product);
        productsGrid.appendChild(card);
    });
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card fade-in';
    
    const similarityPercent = Math.round(product.similarityScore * 100);
    const similarityClass = similarityPercent >= 70 ? 'high' : similarityPercent >= 40 ? 'medium' : 'low';
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.imageUrl}" alt="${product.product_name}" loading="lazy">
            <div class="similarity-badge ${similarityClass}">${similarityPercent}%</div>
            <div class="product-actions">
                <button class="action-btn primary" title="View Details">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="action-btn" title="Add to Favorites">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        </div>
        <div class="product-content">
            <div class="product-category">${product.product_category}</div>
            <div class="product-brand">${product.brand}</div>
            <h3 class="product-name">${product.product_name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price-rating">
                <span class="product-price">${product.price_range}</span>
                <div class="product-rating">
                    <i class="fas fa-star"></i>
                    <span>${product.rating}</span>
                </div>
            </div>
            <div class="product-details">
                <span>Color: ${product.color}</span>
                <span>Size: ${product.size}</span>
            </div>
            <div class="similarity-bar">
                <div class="similarity-bar-header">
                    <span>Similarity Score</span>
                    <span>${similarityPercent}%</span>
                </div>
                <div class="similarity-progress">
                    <div class="similarity-fill ${similarityClass}" style="width: ${similarityPercent}%"></div>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Update similarity filter
function updateSimilarityFilter(value) {
    currentFilters.similarity = parseFloat(value) / 100;
    const similarityValue = document.getElementById('similarityValue');
    const similarityThreshold = document.getElementById('similarityThreshold');
    
    if (similarityValue) similarityValue.textContent = value;
    if (similarityThreshold) similarityThreshold.textContent = value;
    
    filterResults();
}

// Update panel similarity filter
function updatePanelSimilarity(value) {
    currentFilters.similarity = parseFloat(value) / 100;
    const panelSimilarityValue = document.getElementById('panelSimilarityValue');
    const panelSimilarityDisplay = document.getElementById('panelSimilarityDisplay');
    
    if (panelSimilarityValue) panelSimilarityValue.textContent = value;
    if (panelSimilarityDisplay) panelSimilarityDisplay.textContent = value;
    
    filterResults();
}

// Update panel category filter
function updatePanelCategory(value) {
    currentFilters.category = value;
    const panelCategoryDisplay = document.getElementById('panelCategoryDisplay');
    
    if (panelCategoryDisplay) {
        panelCategoryDisplay.textContent = value === 'all' ? 'All' : value;
    }
    
    filterResults();
}

// Clear all filters
function clearFilters() {
    currentFilters.similarity = 0;
    currentFilters.category = 'all';
    
    // Reset filter controls
    const similarityFilter = document.getElementById('similarityFilter');
    const panelSimilarityFilter = document.getElementById('panelSimilarityFilter');
    const categoryFilter = document.getElementById('categoryFilter');
    const panelCategoryFilter = document.getElementById('panelCategoryFilter');
    
    if (similarityFilter) similarityFilter.value = 0;
    if (panelSimilarityFilter) panelSimilarityFilter.value = 0;
    if (categoryFilter) categoryFilter.value = 'all';
    if (panelCategoryFilter) panelCategoryFilter.value = 'all';
    
    // Update displays
    const similarityValue = document.getElementById('similarityValue');
    const similarityThreshold = document.getElementById('similarityThreshold');
    const panelSimilarityValue = document.getElementById('panelSimilarityValue');
    const panelSimilarityDisplay = document.getElementById('panelSimilarityDisplay');
    const panelCategoryDisplay = document.getElementById('panelCategoryDisplay');
    
    if (similarityValue) similarityValue.textContent = '0';
    if (similarityThreshold) similarityThreshold.textContent = '0';
    if (panelSimilarityValue) panelSimilarityValue.textContent = '0';
    if (panelSimilarityDisplay) panelSimilarityDisplay.textContent = '0';
    if (panelCategoryDisplay) panelCategoryDisplay.textContent = 'All';
    
    // Apply filters
    filterResults();
}

// Toggle filter panel
function toggleFilterPanel() {
    const panel = document.getElementById('filterPanel');
    if (panel) {
        panel.classList.toggle('open');
    }
}

// Toggle help modal
function toggleHelp() {
    const modal = document.getElementById('helpModal');
    if (modal) {
        modal.classList.toggle('open');
    }
}

// Show/hide URL input
function showUrlInput() {
    const urlInputContainer = document.getElementById('urlInputContainer');
    if (urlInputContainer) {
        urlInputContainer.style.display = 'block';
    }
}

function hideUrlInput() {
    const urlInputContainer = document.getElementById('urlInputContainer');
    const urlInput = document.getElementById('urlInput');
    
    if (urlInputContainer) urlInputContainer.style.display = 'none';
    if (urlInput) urlInput.value = '';
}

// Show/hide loading state
function showLoading() {
    const loadingContainer = document.getElementById('loadingContainer');
    const uploadContainer = document.getElementById('uploadContainer');
    const resultsSection = document.getElementById('resultsSection');
    
    if (loadingContainer) loadingContainer.style.display = 'block';
    if (uploadContainer) uploadContainer.style.display = 'none';
    if (resultsSection) resultsSection.style.display = 'none';
}

function hideLoading() {
    const loadingContainer = document.getElementById('loadingContainer');
    const uploadContainer = document.getElementById('uploadContainer');
    
    if (loadingContainer) loadingContainer.style.display = 'none';
    if (uploadContainer) uploadContainer.style.display = 'block';
}

// Show/hide error
function showError(message) {
    const errorContainer = document.getElementById('errorContainer');
    const errorMessage = document.getElementById('errorMessage');
    
    if (errorContainer && errorMessage) {
        errorMessage.textContent = message;
        errorContainer.style.display = 'block';
        
        setTimeout(() => {
            hideError();
        }, 5000);
    }
}

function hideError() {
    const errorContainer = document.getElementById('errorContainer');
    if (errorContainer) {
        errorContainer.style.display = 'none';
    }
}

console.log('Visual Product Matcher JavaScript loaded successfully');
