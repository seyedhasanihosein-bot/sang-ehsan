import { Router } from 'express';
import { createOrderHandler, getOrderByIdHandler, getOrders, updateOrderStatusHandler } from '../controllers/orders.controller.js';
import asyncHandler from '../utils/asyncHandler.js';

const orderRouter = Router();

orderRouter.route('/')
  .get(asyncHandler(getOrders))
  .post(asyncHandler(createOrderHandler));
orderRouter.get('/:id', asyncHandler(getOrderByIdHandler));
orderRouter.patch('/:id/status', asyncHandler(updateOrderStatusHandler));

export default orderRouter;
