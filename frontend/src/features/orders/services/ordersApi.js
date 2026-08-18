import { apiGet, apiPost, apiPatch } from '../../../lib/api';

export async function createOrder(orderData) {
  return apiPost('/api/orders', orderData);
}

export async function getOrders() {
  return apiGet('/api/orders');
}

export async function getOrderById(id) {
  return apiGet(`/api/orders/${id}`);
}

export async function updateOrderStatus(id, status) {
  return apiPatch(`/api/orders/${id}/status`, { status });
}
