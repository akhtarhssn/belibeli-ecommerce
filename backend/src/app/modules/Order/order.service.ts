import httpStatus from 'http-status';
import mongoose from 'mongoose';
import { AppError } from '../../errors/AppError';
import { Product } from '../Product/product.model';
import { IOrder } from './order.interface';
import { Order } from './order.model';
import Stripe from 'stripe';
import config from '../../config';

const stripe = new Stripe(config.stripe_secret_key as string, {
  apiVersion: '2025-01-27' as any,
});

const createPaymentIntent = async (amount: number) => {
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(amount * 100), // Stripe expects amount in cents
    currency: 'usd',
    payment_method_types: ['card'],
  });

  return {
    clientSecret: paymentIntent.client_secret,
  };
};

const createOrderIntoDB = async (userId: string, payload: { products: { product: string; quantity: number }[] }) => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    let totalOrderPrice = 0;
    const orderProducts = [];

    for (const item of payload.products) {
      const product = await Product.findById(item.product).session(session);

      if (!product) {
        throw new AppError(httpStatus.NOT_FOUND, `Product with id ${item.product} not found`);
      }

      if (product.inventory < item.quantity) {
        throw new AppError(httpStatus.BAD_REQUEST, `Insufficient stock for ${product.name}`);
      }

      // Update inventory
      product.inventory -= item.quantity;
      await product.save({ session });

      const price = product.discountPrice || product.price;
      const subTotal = price * item.quantity;
      totalOrderPrice += subTotal;

      orderProducts.push({
        product: product._id,
        quantity: item.quantity,
        price: price,
      });
    }

    const orderData: Partial<IOrder> = {
      user: new mongoose.Types.ObjectId(userId) as any,
      products: orderProducts as any,
      totalPrice: totalOrderPrice,
      status: (payload as any).status || 'Pending',
      paymentStatus: (payload as any).paymentStatus || 'Pending',
      transactionId: (payload as any).transactionId,
    };

    const result = await Order.create([orderData], { session });

    await session.commitTransaction();
    await session.endSession();

    return result[0];
  } catch (error: any) {
    await session.abortTransaction();
    await session.endSession();
    throw new Error(error);
  }
};

const getAllOrdersFromDB = async () => {
  const result = await Order.find().populate('user').populate('products.product');
  return result;
};

const getMyOrdersFromDB = async (userId: string) => {
  const result = await Order.find({ user: userId }).populate('products.product');
  return result;
};

const updateOrderStatusInDB = async (id: string, status: string) => {
  const result = await Order.findByIdAndUpdate(id, { status }, { new: true });
  return result;
};

export const OrderServices = {
  createPaymentIntent,
  createOrderIntoDB,
  getAllOrdersFromDB,
  getMyOrdersFromDB,
  updateOrderStatusInDB,
};
