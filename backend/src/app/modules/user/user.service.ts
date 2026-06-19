/* eslint-disable @typescript-eslint/no-explicit-any */
import { JwtPayload } from 'jsonwebtoken';
import config from '../../config';
import { IUser } from './user.interface';
import { User } from './user.model';

const createUserIntoDB = async (password: string, payload: Partial<IUser>) => {
  const userData: Partial<IUser> = { ...payload };

  // if not password use default password
  userData.password = password || (config.default_password as string);

  // Set default role if not provided
  if (!userData.role) {
    userData.role = 'buyer';
  }

  // Set custom ID (e.g., U-0001) or just use email. 
  // For this implementation, we'll use a simple incrementing ID for consistency with user's "organized way"
  const lastUser = await User.findOne({}, { id: 1 }).sort({ createdAt: -1 });
  let nextId = 'U-0001';
  if (lastUser && lastUser.id.startsWith('U-')) {
    const currentId = parseInt(lastUser.id.split('-')[1]);
    nextId = `U-${(currentId + 1).toString().padStart(4, '0')}`;
  }
  userData.id = nextId;

  const newUser = await User.create(userData);
  return newUser;
};

const getMe = async (payload: JwtPayload) => {
  const { _id } = payload;
  const result = await User.findById(_id);
  return result;
};

const changeStatus = async (payload: { status: string }, id: string) => {
  const result = await User.findByIdAndUpdate(id, payload, { new: true });
  return result;
};

const getWishlistFromDB = async (userId: string) => {
  const user = await User.findById(userId).populate('wishlist');
  return user?.wishlist || [];
};

const addToWishlistInDB = async (userId: string, productId: string) => {
  const result = await User.findByIdAndUpdate(
    userId,
    { $addToSet: { wishlist: productId } },
    { new: true },
  );
  return result;
};

const removeFromWishlistFromDB = async (userId: string, productId: string) => {
  const result = await User.findByIdAndUpdate(
    userId,
    { $pull: { wishlist: productId } },
    { new: true },
  );
  return result;
};

export const UserServices = {
  createUserIntoDB,
  getMe,
  changeStatus,
  getWishlistFromDB,
  addToWishlistInDB,
  removeFromWishlistFromDB,
};
