import pool from '../config/db.js';
import { initializeDatabase } from '../config/db.js';

const sampleProducts = [
  {
    name: 'Clavier mécanique RGB',
    price: 79.99,
    stock: 12,
    category: 'informatique',
    description: 'Clavier mécanique gaming avec rétroéclairage RGB personnalisable',
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400'
  },
  {
    name: 'Souris sans fil',
    price: 29.99,
    stock: 25,
    category: 'informatique',
    description: 'Souris ergonomique sans fil avec batterie longue durée',
    imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400'
  },
  {
    name: 'Écran 27 pouces 4K',
    price: 349.99,
    stock: 8,
    category: 'informatique',
    description: 'Moniteur 4K UHD avec technologie IPS et taux de rafraîchissement 144Hz',
    imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400'
  },
  {
    name: 'Casque audio Bluetooth',
    price: 89.99,
    stock: 15,
    category: 'informatique',
    description: 'Casque sans fil avec réduction de bruit active',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'
  },
  {
    name: 'Webcam HD 1080p',
    price: 59.99,
    stock: 20,
    category: 'informatique',
    description: 'Webcam haute définition avec microphone intégré',
    imageUrl: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=400'
  },
  {
    name: 'Lampe de bureau LED',
    price: 34.99,
    stock: 30,
    category: 'maison',
    description: 'Lampe LED réglable avec port USB pour chargement',
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400'
  },
  {
    name: 'Chaise de bureau ergonomique',
    price: 199.99,
    stock: 10,
    category: 'maison',
    description: 'Chaise ergonomique avec support lombaire et accoudoirs réglables',
    imageUrl: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400'
  },
  {
    name: 'Bureau réglable en hauteur',
    price: 299.99,
    stock: 5,
    category: 'maison',
    description: 'Bureau électrique réglable pour travailler assis ou debout',
    imageUrl: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=400'
  },
  {
    name: 'Organisateur de câbles',
    price: 14.99,
    stock: 50,
    category: 'maison',
    description: 'Kit de gestion de câbles pour un bureau bien organisé',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400'
  },
  {
    name: 'Plante artificielle décorative',
    price: 24.99,
    stock: 35,
    category: 'maison',
    description: 'Plante artificielle réaliste pour décoration de bureau',
    imageUrl: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=400'
  },
  {
    name: 'SSD 1TB NVMe',
    price: 119.99,
    stock: 18,
    category: 'informatique',
    description: 'Disque SSD ultra-rapide avec interface NVMe PCIe 4.0',
    imageUrl: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400'
  },
  {
    name: 'Hub USB-C 7 ports',
    price: 44.99,
    stock: 22,
    category: 'informatique',
    description: 'Hub multiport avec HDMI, USB 3.0 et lecteur de cartes SD',
    imageUrl: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400'
  }
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...\n');
    
    // Initialize database
    await initializeDatabase();
    
    // Clear existing products
    await pool.query('DELETE FROM products');
    console.log('🗑️  Cleared existing products');
    
    // Insert sample products
    for (const product of sampleProducts) {
      await pool.query(
        `INSERT INTO products (name, price, stock, category, description, imageUrl) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [product.name, product.price, product.stock, product.category, product.description, product.imageUrl]
      );
    }
    
    console.log(`✅ Successfully seeded ${sampleProducts.length} products\n`);
    
    // Display seeded products
    const [products] = await pool.query('SELECT id, name, price, category, stock FROM products');
    console.log('📦 Seeded products:');
    console.table(products);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
}

seedDatabase();
