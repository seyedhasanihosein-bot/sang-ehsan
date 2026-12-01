import { getProduct, updateProduct } from '../services/products.service.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
import { logActivity } from '../services/logs.service.js';

export async function adjustStock(request, response) {
  const { id } = request.params;
  const { quantity, reason } = request.body;

  const product = getProduct(id);
  if (!product) {
    return errorResponse(response, 'محصول موردنظر پیدا نشد.', 404);
  }

  if (quantity == null || quantity === 0) {
    return errorResponse(response, 'مقدار تغییر موجودی الزامی است.', 400);
  }

  const currentStock = product.stockQuantity != null ? Number(product.stockQuantity) : 0;
  const newStock = currentStock + Number(quantity);

  if (newStock < 0) {
    return errorResponse(response, 'موجودی نمی‌تواند منفی شود.', 400);
  }

  const updated = await updateProduct(id, {
    stockQuantity: newStock,
    updatedAt: new Date().toISOString(),
  });

  await logActivity(request.user, 'adjust_stock', 'inventory', {
    productId: product.id,
    productName: product.name,
    previousStock: currentStock,
    newStock,
    quantityChange: Number(quantity),
    reason: reason || 'adjustment',
  });

  return successResponse(response, updated);
}
