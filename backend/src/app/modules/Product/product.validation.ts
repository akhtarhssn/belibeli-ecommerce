import { z } from 'zod';

const createProductValidationSchema = z.object({
  body: z.object({
    name: z.string({ required_error: 'Product name is required' }),
    description: z.string({ required_error: 'Description is required' }),
    price: z.number({ required_error: 'Price is required' }).positive(),
    discountPrice: z.number().optional(),
    images: z.array(z.string()).min(1, 'At least one image is required'),
    category: z.string({ required_error: 'Category is required' }),
    inventory: z.number({ required_error: 'Inventory is required' }).int().nonnegative(),
    isFlashSale: z.boolean().optional(),
    sizes: z.array(z.string()).optional(),
    gender: z.string().optional(),
    discount: z.number().optional(),
    discountType: z.string().optional(),
    isDraft: z.boolean().optional(),
  }),
});

const updateProductValidationSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    description: z.string().optional(),
    price: z.number().positive().optional(),
    discountPrice: z.number().optional(),
    images: z.array(z.string()).optional(),
    category: z.string().optional(),
    inventory: z.number().int().nonnegative().optional(),
    isFlashSale: z.boolean().optional(),
    sizes: z.array(z.string()).optional(),
    gender: z.string().optional(),
    discount: z.number().optional(),
    discountType: z.string().optional(),
    isDraft: z.boolean().optional(),
    isDeleted: z.boolean().optional(),
  }),
});

export const ProductValidation = {
  createProductValidationSchema,
  updateProductValidationSchema,
};
