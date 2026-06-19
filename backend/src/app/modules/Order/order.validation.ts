import { z } from 'zod';

const createOrderValidationSchema = z.object({
  body: z.object({
    products: z.array(
      z.object({
        product: z.string({ required_error: 'Product ID is required' }),
        quantity: z.number().int().positive(),
      }),
    ).min(1, 'At least one product is required'),
  }),
});

const updateOrderStatusValidationSchema = z.object({
  body: z.object({
    status: z.enum(['Pending', 'Paid', 'Shipped', 'Delivered', 'Cancelled']),
  }),
});

export const OrderValidation = {
  createOrderValidationSchema,
  updateOrderStatusValidationSchema,
};
