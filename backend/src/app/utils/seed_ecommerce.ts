import mongoose from 'mongoose';
import dns from 'node:dns';
import { faker } from '@faker-js/faker';
import bcrypt from 'bcrypt';
import config from '../config';
import { User } from '../modules/user/user.model';
import { Category } from '../modules/Category/category.model';
import { Store } from '../modules/Store/store.model';
import { Product } from '../modules/Product/product.model';
import { Review } from '../modules/Review/review.model';

// Force IPv4 for SRV resolution
dns.setDefaultResultOrder('ipv4first');

const MONGO_URI = config.database_URL;

const categories = [
  { name: 'T-Shirt', description: 'Comfortable and stylish t-shirts for all' },
  { name: 'Shoes', description: 'Trendy footwear for every occasion' },
  { name: 'Watches', description: 'Elegant and durable timepieces' },
  { name: 'Electronics', description: 'Latest gadgets and tech accessories' },
  { name: 'Bags', description: 'Versatile bags for work and travel' },
  { name: 'Home Decor', description: 'Beautify your living space' },
];

const unsplashImages = {
  'T-Shirt': ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518', 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a', 'https://images.unsplash.com/photo-1562157873-818bc0726f68'],
  'Shoes': ['https://images.unsplash.com/photo-1542291026-7eec264c27ff', 'https://images.unsplash.com/photo-1549298916-b41d501d3772', 'https://images.unsplash.com/photo-1560769629-975ec94e6a86'],
  'Watches': ['https://images.unsplash.com/photo-1523275335684-37898b6baf30', 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6', 'https://images.unsplash.com/photo-1508685096489-7a35e107663'],
  'Electronics': ['https://images.unsplash.com/photo-1498050108023-c5249f4df085', 'https://images.unsplash.com/photo-1519389950473-47ba0277781c', 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2'],
  'Bags': ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62', 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7'],
  'Home Decor': ['https://images.unsplash.com/photo-1513506003901-1e6a229e2d15', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7', 'https://images.unsplash.com/photo-1534349762230-e0cadf78f505'],
};

const seedDatabase = async () => {
  try {
    if (!MONGO_URI) throw new Error('MONGO_URI is not defined');
    
    await mongoose.connect(MONGO_URI);
    console.log('🌱 Connected to MongoDB for seeding...');

    // 1. Clear existing data in parallel
    console.log('🗑️  Removing old data...');
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Store.deleteMany({}),
      Product.deleteMany({}),
      Review.deleteMany({}),
    ]);

    // 2. Create Categories
    const createdCategories = await Category.insertMany(categories);
    console.log(`✅ Created ${createdCategories.length} categories.`);

    // 3. Create Admin
    const adminUser = await User.create({
      id: 'U-0001',
      email: 'admin@belibeli.com',
      password: 'admin123', // Pass PLAIN TEXT, User model hooks will hash it
      role: 'admin',
      status: 'Active',
      needPasswordChange: false,
    });
    console.log('👤 Created Admin user.');

    // 4. Create Sellers and Stores
    for (let i = 1; i <= 5; i++) {
        const sellerId = `U-${(i + 1).toString().padStart(4, '0')}`;
        const sellerEmail = `seller${i}@test.com`;
        const seller = await User.create({
          id: sellerId,
          email: sellerEmail,
          password: 'admin123', // Plain Text
          role: 'seller',
          status: 'Active',
          needPasswordChange: false,
        });

        const store = await Store.create({
          name: faker.company.name(),
          logo: faker.image.avatar(),
          banner: `https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop`,
          description: faker.company.catchPhrase(),
          seller: seller._id,
        });

        // 5. Create Products for each Store
        for (const cat of createdCategories) {
          const images = unsplashImages[cat.name as keyof typeof unsplashImages] || [];
          
          for (let j = 0; j < 3; j++) {
             const product = await Product.create({
               name: `${faker.commerce.productAdjective()} ${cat.name}`,
               description: faker.commerce.productDescription(),
               price: parseFloat(faker.commerce.price({ min: 10, max: 1000 })),
               discountPrice: j % 2 === 0 ? parseFloat(faker.commerce.price({ min: 5, max: 500 })) : undefined,
               images: [images[j % images.length], ...images],
               category: cat._id,
               store: store._id,
               inventory: faker.number.int({ min: 0, max: 100 }),
               isFlashSale: j === 0,
               rating: faker.number.float({ min: 3, max: 5, multipleOf: 0.1 }),
             });

             // 6. Create Reviews
             for (let k = 0; k < 2; k++) {
               await Review.create({
                 user: adminUser._id,
                 product: product._id,
                 rating: faker.number.int({ min: 3, max: 5 }),
                 comment: faker.lorem.sentence(),
               });
             }
          }
        }
        console.log(`🏪 Created store for ${sellerEmail} with products.`);
    }

    // 7. Create some Buyers
    const buyers = [];
    for (let i = 1; i <= 5; i++) {
        // We use create() in a loop to ensure hooks run, or insertMany with plain text
        // But for safety with hooks, we'll just loop create or use plain objects
        await User.create({
          id: `U-${(i + 10).toString().padStart(4, '0')}`,
          email: `buyer${i}@test.com`,
          password: 'admin123', // Plain Text
          role: 'buyer',
          status: 'Active',
          needPasswordChange: false,
        });
    }
    console.log('👥 Created Buyer users.');

    console.log('🎉 DATABASE SEEDED SUCCESSFULLY');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);
  }
};

seedDatabase();
