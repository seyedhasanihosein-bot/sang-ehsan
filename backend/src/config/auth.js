const configuredSecret = process.env.JWT_SECRET;
if (process.env.NODE_ENV === 'production' && (!configuredSecret || configuredSecret.length < 32)) {
  throw new Error('Production requires a JWT_SECRET of at least 32 characters.');
}
export const JWT_SECRET = configuredSecret || 'development-only-sang-ehsan-jwt-secret-change-me';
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
