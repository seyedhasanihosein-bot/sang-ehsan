import { getAllProducts, getProductByIdentifier, getFeaturedProducts, addProduct, updateProductById, removeProduct, toPublicProduct } from '../repositories/products.repository.js';

export function listProducts(filters = {}) {
  let products = getAllProducts();
  if (filters.category) products = products.filter((p) => p.category === filters.category);
  if (filters.stoneType) products = products.filter((p) => p.stoneType === filters.stoneType);
  if (filters.search) {
    if (typeof filters.search !== 'string') return [];
    const q = filters.search.slice(0, 120).toLowerCase();
    products = products.filter((p) =>
      (p.name || '').toLowerCase().includes(q) ||
      (p.englishName || '').toLowerCase().includes(q) ||
      (p.category || '').toLowerCase().includes(q)
    );
  }
  if (filters.isActive !== undefined) {
    const active = filters.isActive === 'true' || filters.isActive === true;
    products = products.filter((p) => (p.isActive !== false) === active);
  }
  if (filters.isFeatured !== undefined) {
    const featured = filters.isFeatured === 'true' || filters.isFeatured === true;
    products = products.filter((p) => !!p.isFeatured === featured);
  }
  if (filters.lowStock === 'true') {
    products = products.filter((p) => p.stockQuantity != null && p.lowStockThreshold != null && p.stockQuantity <= p.lowStockThreshold);
  }
  return products;
}

export function listPublicProducts(filters = {}) {
  return listProducts({ ...filters, isActive: true }).map(toPublicProduct);
}

export function getProduct(identifier) {
  const product = getProductByIdentifier(identifier);
  return product;
}

export function getPublicProduct(identifier) {
  const product = getProductByIdentifier(identifier);
  return product ? toPublicProduct(product) : null;
}

export async function createProduct(data) {
  return addProduct(data);
}

export async function updateProduct(id, updates) {
  return updateProductById(id, updates);
}

export async function deleteProduct(id) {
  return removeProduct(id);
}

export function listFeaturedProducts() {
  return getFeaturedProducts().map(toPublicProduct);
}
