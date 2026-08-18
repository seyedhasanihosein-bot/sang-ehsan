/**
 * Central image helper for Sang Ehsan.
 *
 * Re-exports the product image logic so every component references
 * the same image resolution and fallback chains.
 */

export {
  getProductImage,
  getProductImages,
  getProductAlt,
  handleProductImageError,
} from '../features/products/services/productImage';

export { FALLBACK_STONE_IMAGE } from './constants';
