import httpStatus from 'http-status';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { UserServices } from './user.service';

const createUser = catchAsync(async (req, res) => {
  const { password, ...userData } = req.body;

  const result = await UserServices.createUserIntoDB(
    password,
    userData,
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'User created successfully',
    data: result,
  });
});

const getMe = catchAsync(async (req, res) => {
  const result = await UserServices.getMe(req.user);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'User data retrieved successfully',
    data: result,
  });
});

const changeStatus = catchAsync(async (req, res) => {
  const { id } = req.params;

  const result = await UserServices.changeStatus(req.body, id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Status changed successfully',
    data: result,
  });
});

const getWishlist = catchAsync(async (req, res) => {
  const userId = req.user._id;
  const result = await UserServices.getWishlistFromDB(userId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Wishlist retrieved successfully',
    data: result,
  });
});

const addToWishlist = catchAsync(async (req, res) => {
  const userId = req.user._id;
  const { productId } = req.body;
  const result = await UserServices.addToWishlistInDB(userId, productId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Product added to wishlist',
    data: result,
  });
});

const removeFromWishlist = catchAsync(async (req, res) => {
  const userId = req.user._id;
  const { productId } = req.params;
  const result = await UserServices.removeFromWishlistFromDB(userId, productId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Product removed from wishlist',
    data: result,
  });
});

export const UserController = {
  createUser,
  getMe,
  changeStatus,
  getWishlist,
  addToWishlist,
  removeFromWishlist,
};
