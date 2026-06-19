import { IStore } from './store.interface';
import { Store } from './store.model';

const createStoreIntoDB = async (payload: IStore) => {
  const result = await Store.create(payload);
  return result;
};

const getAllStoresFromDB = async () => {
  const result = await Store.find().populate('seller');
  return result;
};

const getSingleStoreFromDB = async (id: string) => {
  const result = await Store.findById(id).populate('seller');
  return result;
};

const getMyStoreFromDB = async (sellerId: string) => {
  console.log({ sellerId })
  const result = await Store.findOne({ seller: sellerId }).populate('seller');

  return result;
};

const updateStoreIntoDB = async (id: string, payload: Partial<IStore>) => {
  const result = await Store.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  return result;
};

const deleteStoreFromDB = async (id: string) => {
  const result = await Store.findByIdAndUpdate(
    id,
    { isDeleted: true },
    { new: true },
  );
  return result;
};

export const StoreServices = {
  createStoreIntoDB,
  getAllStoresFromDB,
  getSingleStoreFromDB,
  getMyStoreFromDB,
  updateStoreIntoDB,
  deleteStoreFromDB,
};
