import { successResponse } from '../utils/apiResponse.js';
import { getAllProducts } from '../repositories/products.repository.js';
import { readOrders } from '../repositories/orders.repository.js';
import { getAllUsers } from '../repositories/users.repository.js';

export async function getDashboard(request, response) {
  const [products, orders, users] = await Promise.all([
    Promise.resolve(getAllProducts()),
    readOrders(),
    getAllUsers(),
  ]);

  const activeProducts = products.filter((p) => p.isActive !== false).length;
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;
  const completedOrders = orders.filter((o) => o.status === 'completed').length;
  const lowStock = products.filter((p) => p.stockQuantity != null && p.lowStockThreshold != null && p.stockQuantity <= p.lowStockThreshold).length;

  const recentOrders = orders.slice(0, 5);
  const recentProducts = products
    .filter((p) => p.updatedAt)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 5);

  return successResponse(response, {
    stats: {
      totalProducts: products.length,
      activeProducts,
      totalOrders: orders.length,
      pendingOrders,
      completedOrders,
      lowStock,
      totalUsers: users.length,
    },
    recentOrders,
    recentProducts,
  });
}
