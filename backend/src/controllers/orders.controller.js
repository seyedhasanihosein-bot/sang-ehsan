import { createOrder, getOrderById, listOrders, updateOrderStatus, validateOrderData } from '../services/orders.service.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

export async function getOrders(request, response) {
  const orders = await listOrders();
  return successResponse(response, orders);
}

export async function getOrderByIdHandler(request, response) {
  const order = await getOrderById(request.params.id);
  if (!order) {
    return errorResponse(response, 'سفارش موردنظر پیدا نشد.', 404);
  }
  return successResponse(response, order);
}

export async function createOrderHandler(request, response) {
  const { customer, projectType, message } = request.body;
  const validation = validateOrderData(request.body);

  if (!validation.valid) {
    return errorResponse(response, validation.message, 400);
  }

  const order = await createOrder(customer, projectType, message, validation.normalizedItems);
  return successResponse(response, order, 201);
}

export async function updateOrderStatusHandler(request, response) {
  const { status } = request.body;
  const result = await updateOrderStatus(request.params.id, status);

  if (result.error) {
    const statusCode = result.error === 'سفارش موردنظر پیدا نشد.' ? 404 : 400;
    return errorResponse(response, result.error, statusCode);
  }

  return successResponse(response, result.order);
}
