import http, { apiGet, apiPost, apiPatch, apiDelete } from '../../../lib/api';

const TOKEN_KEY = 'sang_ehsan_admin_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function setAuthHeader() {
  const token = getToken();
  if (token) {
    http.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }
}

export function removeAuthHeader() {
  delete http.defaults.headers.common['Authorization'];
}

setAuthHeader();

// Auth
export async function loginAdmin(email, password) {
  const { data } = await http.post('/api/admin/auth/login', { email, password });
  if (data.data.token) {
    setToken(data.data.token);
    setAuthHeader();
  }
  return data.data;
}

export async function getMe() {
  return apiGet('/api/admin/auth/me');
}

// Dashboard
export async function getDashboard() {
  return apiGet('/api/admin/dashboard');
}

// Products
export async function getProducts(params = {}) {
  return apiGet('/api/products/admin/list?' + new URLSearchParams(params).toString());
}

export async function getProduct(id) {
  return apiGet(`/api/products/admin/${encodeURIComponent(id)}`);
}

export async function createProduct(productData) {
  return apiPost('/api/products', productData);
}

export async function updateProduct(id, productData) {
  return apiPatch(`/api/products/${id}`, productData);
}

export async function deleteProduct(id) {
  return apiDelete(`/api/products/${id}`);
}

// Orders
export { getOrders, updateOrderStatus, getOrderById } from '../../orders/services/ordersApi';

// Users
export async function getUsers() {
  return apiGet('/api/admin/auth/users');
}

export async function getUser(id) {
  return apiGet(`/api/admin/auth/users/${id}`);
}

export async function createUser(userData) {
  return apiPost('/api/admin/auth/users', userData);
}

export async function updateUser(id, userData) {
  return apiPatch(`/api/admin/auth/users/${id}`, userData);
}

export async function deleteUser(id) {
  return apiDelete(`/api/admin/auth/users/${id}`);
}

// Uploads
export async function uploadFile(file) {
  const formData = new FormData();
  formData.append('file', file);
  const { data } = await http.post('/api/uploads', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data.data;
}

// Logs
export async function getLogs(params = {}) {
  return apiGet('/api/admin/logs?' + new URLSearchParams(params).toString());
}

// Settings
export async function getSettings() {
  return apiGet('/api/admin/settings');
}

export async function updateSettings(settingsData) {
  return apiPatch('/api/admin/settings', settingsData);
}

// Inventory
export async function getInventory() {
  return apiGet('/api/products/admin/list?lowStock=true');
}

export async function adjustStock(productId, adjustment) {
  return apiPost(`/api/admin/inventory/${productId}/adjust`, adjustment);
}
