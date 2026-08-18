import { randomUUID } from 'crypto';
import { readOrders, updateOrders } from '../repositories/orders.repository.js';

const orderStatuses = ['pending', 'contacted', 'priced', 'confirmed', 'cancelled', 'completed'];

function normalizeItem(item) {
  const quantity = Math.max(1, Number(item.quantity) || 1);
  const unitPrice =
    item.priceStatus === 'fixed' && Number.isFinite(Number(item.unitPrice))
      ? Number(item.unitPrice)
      : null;

  return {
    productId: String(item.productId || ''),
    slug: String(item.slug || ''),
    name: String(item.name || ''),
    englishName: String(item.englishName || ''),
    arabicName: String(item.arabicName || ''),
    mainImage: String(item.mainImage || ''),
    quantity,
    dimensions: String(item.dimensions || ''),
    thickness: String(item.thickness || ''),
    finishType: String(item.finishType || ''),
    notes: String(item.notes || ''),
    priceStatus: unitPrice === null ? 'contact' : 'fixed',
    unitPrice,
    lineTotal: unitPrice === null ? null : unitPrice * quantity,
  };
}

export function validateOrderData(body) {
  const { customer = {}, projectType = '', message = '', items } = body;

  if (!customer.fullName?.trim() || !customer.phone?.trim() || !customer.city?.trim()) {
    return { valid: false, message: 'نام، شماره تماس و شهر الزامی هستند.' };
  }

  if (!Array.isArray(items) || items.length === 0) {
    return { valid: false, message: 'سبد سفارش نباید خالی باشد.' };
  }

  const normalizedItems = items.map(normalizeItem);
  if (normalizedItems.some((item) => !item.productId || !item.slug || !item.name)) {
    return { valid: false, message: 'اطلاعات یکی از محصولات معتبر نیست.' };
  }

  return { valid: true, normalizedItems };
}

export async function createOrder(customer, projectType, message, normalizedItems) {
  const now = new Date().toISOString();
  const order = {
    id: `ord_${randomUUID()}`,
    customer: {
      fullName: customer.fullName.trim(),
      phone: customer.phone.trim(),
      city: customer.city.trim(),
      address: String(customer.address || '').trim(),
      preferredContactMethod: String(customer.preferredContactMethod || 'phone'),
    },
    projectType: String(projectType).trim(),
    message: String(message).trim(),
    items: normalizedItems,
    subtotal: normalizedItems.reduce(
      (total, item) => total + (item.lineTotal || 0),
      0,
    ),
    hasPriceInquiryItems: normalizedItems.some((item) => item.lineTotal === null),
    status: 'pending',
    createdAt: now,
    updatedAt: now,
  };

  await updateOrders((orders) => {
    orders.unshift(order);
  });

  return order;
}

export async function listOrders() {
  return readOrders();
}

export async function getOrderById(id) {
  const orders = await readOrders();
  return orders.find((item) => item.id === id) || null;
}

export async function updateOrderStatus(id, status) {
  if (!orderStatuses.includes(status)) {
    return { error: 'وضعیت سفارش معتبر نیست.' };
  }

  const updatedOrder = await updateOrders((orders) => {
    const orderIndex = orders.findIndex((item) => item.id === id);
    if (orderIndex === -1) return null;
    const nextOrder = { ...orders[orderIndex], status, updatedAt: new Date().toISOString() };
    orders[orderIndex] = nextOrder;
    return nextOrder;
  });

  if (!updatedOrder) {
    return { error: 'سفارش موردنظر پیدا نشد.' };
  }

  return { order: updatedOrder };
}
