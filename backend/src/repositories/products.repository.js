import { fileURLToPath } from 'url';
import { readFile, writeFile } from 'fs/promises';
import products from '../data/products.js';

const productsFilePath = fileURLToPath(new URL('../data/products.js', import.meta.url));
let productsWriteQueue = Promise.resolve();

export function getAllProducts() {
  return products;
}

export function getProductByIdentifier(identifier) {
  return products.find(
    (item) => item.id === identifier || item.slug === identifier,
  ) || null;
}

export function getFeaturedProducts() {
  return products.filter((product) => product.isFeatured);
}

export function toPublicProduct(product) {
  if (!product) return null;
  const { price, priceStatus, unitPrice, discountPrice, stockQuantity, lowStockThreshold, ...publicProduct } = product;
  return publicProduct;
}

export async function addProduct(productData) {
  const operation = productsWriteQueue.then(async () => {
    products.push(productData);
    await writeProductsFile();
    return productData;
  });
  productsWriteQueue = operation.catch(() => {});
  return operation;
}

export async function updateProductById(id, updates) {
  const operation = productsWriteQueue.then(async () => {
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return null;
    products[index] = { ...products[index], ...updates };
    await writeProductsFile();
    return products[index];
  });
  productsWriteQueue = operation.catch(() => {});
  return operation;
}

export async function removeProduct(id) {
  const operation = productsWriteQueue.then(async () => {
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return false;
    products.splice(index, 1);
    await writeProductsFile();
    return true;
  });
  productsWriteQueue = operation.catch(() => {});
  return operation;
}

async function writeProductsFile() {
  const content = `const products = ${JSON.stringify(products, null, 2)};\n\nexport default products;\n`;
  await writeFile(productsFilePath, content, 'utf8');
}
