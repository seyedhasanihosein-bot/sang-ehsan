import { listProducts, listPublicProducts, getProduct, createProduct, updateProduct, deleteProduct } from '../services/products.service.js';
import { toPublicProduct } from '../repositories/products.repository.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
import { logActivity } from '../services/logs.service.js';
import { randomUUID } from 'crypto';

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\p{L}\p{N}_-]+/gu, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

function validateProductPayload(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return 'اطلاعات محصول معتبر نیست.';
  const textFields = ['name', 'englishName', 'arabicName', 'slug', 'category', 'englishCategory', 'arabicCategory', 'stoneType', 'englishStoneType', 'arabicStoneType', 'color', 'englishColor', 'arabicColor', 'origin', 'englishOrigin', 'arabicOrigin', 'dimensions', 'englishDimensions', 'arabicDimensions', 'thickness', 'englishThickness', 'arabicThickness', 'stockStatus', 'priceStatus', 'unit', 'description', 'englishDescription', 'arabicDescription', 'technicalSpecs', 'englishTechnicalSpecs', 'arabicTechnicalSpecs', 'mainImage'];
  if (textFields.some((field) => body[field] !== undefined && (typeof body[field] !== 'string' || body[field].length > (field.toLowerCase().includes('description') || field.toLowerCase().includes('specs') ? 12000 : 500)))) return 'یکی از فیلدهای متنی محصول معتبر نیست.';
  if (body.slug && (body.slug.length > 180 || !/^[\p{L}\p{N}_-]+$/u.test(body.slug))) return 'شناسهٔ محصول معتبر نیست.';
  if (body.stockStatus !== undefined && !['in-stock', 'out-of-stock'].includes(body.stockStatus)) return 'وضعیت موجودی معتبر نیست.';
  if (body.priceStatus !== undefined && !['contact', 'fixed'].includes(body.priceStatus)) return 'نوع قیمت معتبر نیست.';
  for (const field of ['price', 'discountPrice', 'stockQuantity', 'lowStockThreshold']) {
    if (body[field] !== undefined && body[field] !== null && (!['number', 'string'].includes(typeof body[field]) || !String(body[field]).trim() || !Number.isFinite(Number(body[field])) || Number(body[field]) < 0 || Number(body[field]) > 1_000_000_000_000)) return 'مقدار قیمت یا موجودی معتبر نیست.';
  }
  for (const field of ['finishType', 'englishFinishType', 'arabicFinishType', 'applications', 'englishApplications', 'arabicApplications', 'images', 'galleryImages']) {
    if (body[field] !== undefined && (!Array.isArray(body[field]) || body[field].length > 100 || body[field].some((value) => typeof value !== 'string' || value.length > 2048))) return 'فهرست مشخصات یا تصاویر معتبر نیست.';
    if (['images', 'galleryImages'].includes(field) && Array.isArray(body[field]) && body[field].some((url) => url && !((url.startsWith('/') && !url.startsWith('//')) || /^https:\/\/[^\s]+$/i.test(url)))) return 'نشانی تصویر باید امن و معتبر باشد.';
  }
  if (body.mainImage && !((body.mainImage.startsWith('/') && !body.mainImage.startsWith('//')) || /^https:\/\/[^\s]+$/i.test(body.mainImage))) return 'نشانی تصویر باید امن و معتبر باشد.';
  for (const field of ['isFeatured', 'isActive']) {
    if (body[field] !== undefined && typeof body[field] !== 'boolean') return 'وضعیت نمایش محصول باید درست یا نادرست باشد.';
  }
  return null;
}

export function getAllProducts(request, response) {
  const products = listPublicProducts(request.query);
  return successResponse(response, products);
}

export function getAllAdminProducts(request, response) {
  return successResponse(response, listProducts(request.query));
}

export function getProductByIdentifier(request, response) {
  const product = getProduct(request.params.identifier);
  if (!product || product.isActive === false) {
    return errorResponse(response, 'محصول موردنظر پیدا نشد.', 404);
  }
  return successResponse(response, toPublicProduct(product));
}

export function getAdminProductById(request, response) {
  const product = getProduct(request.params.id);
  if (!product) return errorResponse(response, 'محصول موردنظر پیدا نشد.', 404);
  return successResponse(response, product);
}

export async function createProductHandler(request, response) {
  const body = request.body;
  const validationError = validateProductPayload(body);
  if (validationError) return errorResponse(response, validationError, 400);
  if (!body.name?.trim() || !body.category?.trim()) {
    return errorResponse(response, 'نام و دسته‌بندی محصول الزامی است.', 400);
  }
  const id = `prod_${randomUUID()}`;
  const product = {
    id,
    slug: body.slug || slugify(body.name || body.englishName || 'product') || id,
    name: body.name || '',
    englishName: body.englishName || '',
    arabicName: body.arabicName || '',
    category: body.category || '',
    englishCategory: body.englishCategory || '',
    arabicCategory: body.arabicCategory || '',
    stoneType: body.stoneType || '',
    englishStoneType: body.englishStoneType || '',
    arabicStoneType: body.arabicStoneType || '',
    color: body.color || '',
    englishColor: body.englishColor || '',
    arabicColor: body.arabicColor || '',
    origin: body.origin || '',
    englishOrigin: body.englishOrigin || '',
    arabicOrigin: body.arabicOrigin || '',
    dimensions: body.dimensions || '',
    englishDimensions: body.englishDimensions || '',
    arabicDimensions: body.arabicDimensions || '',
    thickness: body.thickness || '',
    englishThickness: body.englishThickness || '',
    arabicThickness: body.arabicThickness || '',
    finishType: Array.isArray(body.finishType) ? body.finishType : [],
    englishFinishType: Array.isArray(body.englishFinishType) ? body.englishFinishType : [],
    arabicFinishType: Array.isArray(body.arabicFinishType) ? body.arabicFinishType : [],
    applications: Array.isArray(body.applications) ? body.applications : [],
    englishApplications: Array.isArray(body.englishApplications) ? body.englishApplications : [],
    arabicApplications: Array.isArray(body.arabicApplications) ? body.arabicApplications : [],
    stockStatus: body.stockStatus || 'in-stock',
    priceStatus: body.priceStatus || 'contact',
    price: body.price != null ? Number(body.price) : null,
    discountPrice: body.discountPrice != null ? Number(body.discountPrice) : null,
    stockQuantity: body.stockQuantity != null ? Number(body.stockQuantity) : null,
    lowStockThreshold: body.lowStockThreshold != null ? Number(body.lowStockThreshold) : null,
    unit: body.unit || 'm2',
    description: body.description || '',
    englishDescription: body.englishDescription || '',
    arabicDescription: body.arabicDescription || '',
    technicalSpecs: body.technicalSpecs || '',
    englishTechnicalSpecs: body.englishTechnicalSpecs || '',
    arabicTechnicalSpecs: body.arabicTechnicalSpecs || '',
    mainImage: body.mainImage || '',
    images: Array.isArray(body.images) ? body.images : [],
    galleryImages: Array.isArray(body.galleryImages) ? body.galleryImages : [],
    isFeatured: !!body.isFeatured,
    isActive: body.isActive !== false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const created = await createProduct(product);
  await logActivity(request.user, 'create_product', 'product', { productId: created.id, name: created.name });
  const { price, priceStatus: _ps, unitPrice, ...publicProduct } = created;
  return successResponse(response, publicProduct, 201);
}

export async function updateProductHandler(request, response) {
  const existing = getProduct(request.params.id);
  if (!existing) {
    return errorResponse(response, 'محصول موردنظر پیدا نشد.', 404);
  }

  const body = request.body;
  const validationError = validateProductPayload(body);
  if (validationError) return errorResponse(response, validationError, 400);
  const updates = {};
  const fields = ['name', 'englishName', 'arabicName', 'slug', 'category', 'englishCategory', 'arabicCategory',
    'stoneType', 'englishStoneType', 'arabicStoneType', 'color', 'englishColor', 'arabicColor',
    'origin', 'englishOrigin', 'arabicOrigin', 'dimensions', 'englishDimensions', 'arabicDimensions',
    'thickness', 'englishThickness', 'arabicThickness', 'stockStatus', 'priceStatus',
    'description', 'englishDescription', 'arabicDescription',
    'technicalSpecs', 'englishTechnicalSpecs', 'arabicTechnicalSpecs',
    'mainImage', 'unit'];

  for (const f of fields) {
    if (body[f] !== undefined) updates[f] = body[f];
  }

  if (body.price !== undefined) updates.price = body.price != null ? Number(body.price) : null;
  if (body.discountPrice !== undefined) updates.discountPrice = body.discountPrice != null ? Number(body.discountPrice) : null;
  if (body.stockQuantity !== undefined) updates.stockQuantity = body.stockQuantity != null ? Number(body.stockQuantity) : null;
  if (body.lowStockThreshold !== undefined) updates.lowStockThreshold = body.lowStockThreshold != null ? Number(body.lowStockThreshold) : null;
  if (body.isFeatured !== undefined) updates.isFeatured = !!body.isFeatured;
  if (body.isActive !== undefined) updates.isActive = !!body.isActive;

  for (const arrField of ['finishType', 'englishFinishType', 'arabicFinishType', 'applications', 'englishApplications', 'arabicApplications', 'images', 'galleryImages']) {
    if (Array.isArray(body[arrField])) updates[arrField] = body[arrField];
  }

  if (body.name && !body.slug) {
    updates.slug = slugify(body.name);
  }

  updates.updatedAt = new Date().toISOString();

  const updated = await updateProduct(request.params.id, updates);
  if (!updated) {
    return errorResponse(response, 'خطا در به‌روزرسانی محصول.', 500);
  }
  await logActivity(request.user, 'update_product', 'product', { productId: updated.id, name: updated.name });
  const { price, priceStatus: _ps, unitPrice, ...publicProduct } = updated;
  return successResponse(response, publicProduct);
}

export async function deleteProductHandler(request, response) {
  const existing = getProduct(request.params.id);
  if (!existing) {
    return errorResponse(response, 'محصول موردنظر پیدا نشد.', 404);
  }
  await deleteProduct(request.params.id);
  await logActivity(request.user, 'delete_product', 'product', { productId: existing.id, name: existing.name });
  return successResponse(response, { message: 'محصول با موفقیت حذف شد.' });
}
