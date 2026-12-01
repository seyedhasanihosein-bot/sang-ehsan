import { Router } from 'express';
import { upload, uploadFile } from '../controllers/uploads.controller.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import { createRateLimiter } from '../middleware/rateLimit.middleware.js';

const uploadRouter = Router();

uploadRouter.post('/', authenticate, authorize('admin'), createRateLimiter({ windowMs: 60 * 60 * 1000, max: 60 }), upload.single('file'), uploadFile);

export default uploadRouter;
