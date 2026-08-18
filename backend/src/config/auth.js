export const JWT_SECRET = process.env.JWT_SECRET || 'sang-ehsan-jwt-secret-change-in-production';
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '24h';
export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  INVENTORY_MANAGER: 'inventory_manager',
  SALES_MANAGER: 'sales_manager',
};
export const ROLE_HIERARCHY = {
  super_admin: ['super_admin', 'admin', 'inventory_manager', 'sales_manager'],
  admin: ['admin', 'inventory_manager', 'sales_manager'],
  inventory_manager: ['inventory_manager'],
  sales_manager: ['sales_manager'],
};
