import { Types } from 'mongoose';

export interface IStore {
  name: string;
  logo?: string;
  banner?: string;
  description?: string;
  seller: Types.ObjectId; // Reference to User
  status: 'Active' | 'Blocked';
  isDeleted: boolean;
}
