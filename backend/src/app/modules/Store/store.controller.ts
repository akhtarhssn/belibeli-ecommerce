import httpStatus from 'http-status';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { StoreServices } from './store.service';

const createStore = catchAsync(async (req, res) => {
  // seller id from auth middleware
  const seller = req.user._id;
  const result = await StoreServices.createStoreIntoDB({ ...req.body, seller });

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Store created successfully',
    data: result,
  });
});

const getAllStores = catchAsync(async (req, res) => {
  const result = await StoreServices.getAllStoresFromDB();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Stores retrieved successfully',
    data: result,
  });
});

const getSingleStore = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await StoreServices.getSingleStoreFromDB(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Store retrieved successfully',
    data: result,
  });
});

const getMyStore = catchAsync(async (req, res) => {
  const sellerId = req.user._id;
  console.log({ sellerId });
  const result = await StoreServices.getMyStoreFromDB(sellerId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'My store data retrieved successfully',
    data: result,
  });
});

const updateStore = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await StoreServices.updateStoreIntoDB(id, req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Store updated successfully',
    data: result,
  });
});

const deleteStore = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await StoreServices.deleteStoreFromDB(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Store deleted successfully',
    data: result,
  });
});

export const StoreControllers = {
  createStore,
  getAllStores,
  getSingleStore,
  getMyStore,
  updateStore,
  deleteStore,
};
