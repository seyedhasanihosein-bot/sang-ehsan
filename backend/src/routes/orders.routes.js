import { Router } from 'express';
import { createOrderHandler, getOrderByIdHandler, getOrders, updateOrderStatusHandler } from '../controllers/orders.controller.js';
import asyncHandler from '../utils/asyncHandler.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import { createRateLimiter } from '../middleware/rateLimit.middleware.js';

const orderRouter = Router();

orderRouter.route('/')
  .get(authenticate, authorize('admin'), asyncHandler(getOrders))
  .post(createRateLimiter({ windowMs: 60 * 60 * 1000, max: 20, message: 'تعداد درخواست‌های سفارش زیاد است. کمی بعد دوباره تلاش کنید.' }), asyncHandler(createOrderHandler));
orderRouter.get('/:id', authenticate, authorize('admin'), asyncHandler(getOrderByIdHandler));
orderRouter.patch('/:id/status', authenticate, authorize('admin'), asyncHandler(updateOrderStatusHandler));

export default orderRouter;
