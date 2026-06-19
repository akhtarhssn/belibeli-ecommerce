/* eslint-disable no-unused-vars */
import { Model, Types } from 'mongoose';
import { USER_ROLE } from './user.constant';

export interface IUser {
  _id: string;
  id: string;
  password?: string;
  email: string;
  needPasswordChange: boolean;
  passwordChangedAt?: Date;
  // forgotPasswordTokenTime?: Date;
  passwordResetVersion?: number;
  role: 'superAdmin' | 'admin' | 'seller' | 'buyer';
  status: 'Active' | 'Blocked';
  isDeleted: boolean;
  wishlist?: Types.ObjectId[];
}

// Custom static methods:
export interface UserModel extends Model<IUser> {
  userExists(id: string): Promise<IUser | null>;
  isPasswordMatch(plainPass: string, hashedPass: string): Promise<boolean>;
  JwtIssueBeforePassChange(
    passwordChangedTimeStamp: Date,
    jwtIssueTimeStamp: number,
  ): boolean;
}

export type TUserRole = keyof typeof USER_ROLE;
