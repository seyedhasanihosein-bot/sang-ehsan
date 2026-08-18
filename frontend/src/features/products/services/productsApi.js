import { apiGet } from '../../../lib/api';

export async function getProducts() {
  return apiGet('/api/products');
}

export async function getProduct(identifier) {
  return apiGet(`/api/products/${identifier}`);
}
