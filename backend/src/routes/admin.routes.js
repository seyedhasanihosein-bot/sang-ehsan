import { Router } from 'express';
import authRouter from './auth.routes.js';
import { getDashboard } from '../controllers/admin.controller.js';
import { getLogs } from '../controllers/logs.controller.js';
import { getSettingsHandler, updateSettingsHandler } from '../controllers/settings.controller.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import asyncHandler from '../utils/asyncHandler.js';

const adminRouter = Router();

// Auth routes (public login, protected others)
adminRouter.use('/auth', authRouter);

// Dashboard
adminRouter.get('/dashboard', authenticate, authorize('admin'), asyncHandler(getDashboard));

// Activity logs
adminRouter.get('/logs', authenticate, authorize('admin'), asyncHandler(getLogs));

// Settings
adminRouter.get('/settings', authenticate, authorize('admin'), asyncHandler(getSettingsHandler));
adminRouter.patch('/settings', authenticate, authorize('super_admin'), asyncHandler(updateSettingsHandler));

export default adminRouter;
