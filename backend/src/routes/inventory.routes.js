import { Router } from 'express';
import { adjustStock } from '../controllers/inventory.controller.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import asyncHandler from '../utils/asyncHandler.js';

const inventoryRouter = Router();

inventoryRouter.post('/:id/adjust', authenticate, authorize('admin', 'inventory_manager'), asyncHandler(adjustStock));

export default inventoryRouter;
