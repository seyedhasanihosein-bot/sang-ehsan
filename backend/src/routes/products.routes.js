import { Router } from 'express';
import { getAllProducts, getAllAdminProducts, getAdminProductById, getProductByIdentifier, createProductHandler, updateProductHandler, deleteProductHandler } from '../controllers/products.controller.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import asyncHandler from '../utils/asyncHandler.js';

const productRouter = Router();

productRouter.get('/admin/list', authenticate, authorize('admin'), getAllAdminProducts);
productRouter.get('/admin/:id', authenticate, authorize('admin'), getAdminProductById);
productRouter.get('/', getAllProducts);
productRouter.get('/:identifier', getProductByIdentifier);
productRouter.post('/', authenticate, authorize('admin'), asyncHandler(createProductHandler));
productRouter.patch('/:id', authenticate, authorize('admin'), asyncHandler(updateProductHandler));
productRouter.delete('/:id', authenticate, authorize('admin'), asyncHandler(deleteProductHandler));

export default productRouter;
