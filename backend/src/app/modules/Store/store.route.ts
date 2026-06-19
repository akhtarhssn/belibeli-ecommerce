import { Router } from 'express';
import validateRequest from '../../middleware/validateRequest';
import { StoreControllers } from './store.controller';
import { StoreValidation } from './store.validation';
import auth from '../../middleware/auth';
import { USER_ROLE } from '../user/user.constant';

const router = Router();

router.post(
  '/',
  auth(USER_ROLE.seller),
  validateRequest(StoreValidation.createStoreValidationSchema),
  StoreControllers.createStore,
);

router.get('/', StoreControllers.getAllStores);

router.get('/my-store', auth(USER_ROLE.seller), StoreControllers.getMyStore);

router.get('/:id', StoreControllers.getSingleStore);

router.patch(
  '/:id',
  auth(USER_ROLE.superAdmin, USER_ROLE.admin, USER_ROLE.seller),
  validateRequest(StoreValidation.updateStoreValidationSchema),
  StoreControllers.updateStore,
);

router.delete(
  '/:id',
  auth(USER_ROLE.superAdmin, USER_ROLE.admin),
  StoreControllers.deleteStore,
);

export const StoreRoutes = router;
