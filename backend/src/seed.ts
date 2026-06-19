import dns from 'node:dns';

// Force public DNS servers (fixes most Windows/Bun SRV issues)
dns.setServers(['1.1.1.1', '8.8.8.8']);


import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import crypto from 'crypto';

import config from './app/config';
import { User } from './app/modules/user/user.model';
import { Product } from './app/modules/Product/product.model';
import { Order } from './app/modules/Order/order.model';

async function seedData() {
  console.log('Connecting to MongoDB...');
  await mongoose.connect(config.database_URL as string);

  try {
    console.log('Clearing old dummy buyers and their orders...');
    // We identify dummy users by a specific pattern in their email or ID
    const dummyEmails = [
      'dummy_buyer1@example.com',
      'dummy_buyer2@example.com',
      'dummy_buyer3@example.com',
      'dummy_buyer4@example.com',
      'dummy_buyer5@example.com'
    ];

    const existingDummies = await User.find({ email: { $in: dummyEmails } });
    const dummyIds = existingDummies.map(u => u._id);

    if (dummyIds.length > 0) {
      await Order.deleteMany({ user: { $in: dummyIds } });
      await User.deleteMany({ _id: { $in: dummyIds } });
    }

    console.log('Creating new dummy buyers...');
    const hashedPass = await bcrypt.hash('password123', Number(config.bcrypt_salt_round));

    const buyers = [];
    for (let i = 1; i <= 5; i++) {
      const user = await User.create({
        id: `DUMMY-BUYER-${i}-${crypto.randomBytes(4).toString('hex')}`,
        email: `dummy_buyer${i}@example.com`,
        password: 'password123', // Model pre-save hook handles hashing usually, but let's just pass plain text to trigger pre-save hook
        needPasswordChange: false,
        role: 'buyer',
        status: 'Active',
      });
      buyers.push(user);
    }

    console.log('Fetching existing products to create orders...');
    const products = await Product.find({ isDeleted: false });

    if (products.length === 0) {
      console.log('No products found in DB. Please create some products first.');
      process.exit(1);
    }

    console.log(`Found ${products.length} products. Generating dummy orders...`);

    const statuses = ['Pending', 'Paid', 'Shipped', 'Delivered', 'Cancelled'];
    const dummyOrders = [];

    // Generate 50 random orders over the last 6 months
    const now = new Date();
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(now.getMonth() - 6);

    for (let i = 0; i < 50; i++) {
      // Random buyer
      const buyer = buyers[Math.floor(Math.random() * buyers.length)];

      // Random product(s)
      const numProducts = Math.floor(Math.random() * 3) + 1; // 1 to 3 products per order
      const orderProducts = [];
      let totalPrice = 0;

      for (let j = 0; j < numProducts; j++) {
        const product = products[Math.floor(Math.random() * products.length)];
        const quantity = Math.floor(Math.random() * 5) + 1;
        const price = product.price; // or discountPrice
        totalPrice += price * quantity;

        orderProducts.push({
          product: product._id,
          quantity,
          price
        });
      }

      // Random date
      const randomDate = new Date(sixMonthsAgo.getTime() + Math.random() * (now.getTime() - sixMonthsAgo.getTime()));

      // Random status
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const paymentStatus = status === 'Cancelled' ? 'Failed' : (status === 'Pending' ? 'Pending' : 'Paid');

      dummyOrders.push({
        user: buyer._id,
        products: orderProducts,
        totalPrice,
        status,
        paymentStatus,
        createdAt: randomDate,
        updatedAt: randomDate
      });
    }

    await Order.insertMany(dummyOrders);
    console.log(`Successfully seeded ${dummyOrders.length} dummy orders.`);

  } catch (error) {
    console.error('Seeding error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
    process.exit(0);
  }
}

seedData();
