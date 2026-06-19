import { Router } from 'express';
import validateRequest from '../../middleware/validateRequest';
import { OrderControllers } from './order.controller';
import { OrderValidation } from './order.validation';
import auth from '../../middleware/auth';
import { USER_ROLE } from '../user/user.constant';

const router = Router();

router.post(
  '/create-payment-intent',
  auth(USER_ROLE.buyer),
  OrderControllers.createPaymentIntent,
);

router.post(
  '/',
  auth(USER_ROLE.buyer),
  validateRequest(OrderValidation.createOrderValidationSchema),
  OrderControllers.createOrder,
);

router.get(
  '/',
  auth(USER_ROLE.superAdmin, USER_ROLE.admin),
  OrderControllers.getAllOrders,
);

router.get(
  '/my-orders',
  auth(USER_ROLE.buyer),
  OrderControllers.getMyOrders,
);

router.patch(
  '/:id/status',
  auth(USER_ROLE.superAdmin, USER_ROLE.admin),
  validateRequest(OrderValidation.updateOrderStatusValidationSchema),
  OrderControllers.updateOrderStatus,
);

export const OrderRoutes = router;
