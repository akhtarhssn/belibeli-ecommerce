import { Types } from 'mongoose';

export interface IProduct {
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  images: string[];
  category: Types.ObjectId; // Reference to Category
  store: Types.ObjectId; // Reference to Store
  inventory: number;
  rating?: number;
  isFlashSale?: boolean;
  sizes?: string[];
  gender?: string;
  discount?: number;
  discountType?: string;
  isDraft?: boolean;
  isDeleted: boolean;
}
