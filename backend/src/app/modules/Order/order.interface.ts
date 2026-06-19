import { Types } from 'mongoose';

export interface IOrderProduct {
  product: Types.ObjectId;
  quantity: number;
  price: number; // Price at the time of order
}

export interface IOrder {
  user: Types.ObjectId; // Buyer
  products: IOrderProduct[];
  totalPrice: number;
  status: 'Pending' | 'Paid' | 'Shipped' | 'Delivered' | 'Cancelled';
  paymentStatus: 'Pending' | 'Paid' | 'Failed';
  transactionId?: string;
  isDeleted: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
