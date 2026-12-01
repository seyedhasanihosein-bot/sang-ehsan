import { Router } from 'express';
import { login, getMe, getUsers, getUser, createUserHandler, updateUserHandler, deleteUserHandler } from '../controllers/auth.controller.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import asyncHandler from '../utils/asyncHandler.js';
import { createRateLimiter } from '../middleware/rateLimit.middleware.js';

const authRouter = Router();

authRouter.post('/login', createRateLimiter({ windowMs: 15 * 60 * 1000, max: 8, message: 'تعداد تلاش‌ها بیش از حد مجاز است. کمی بعد دوباره امتحان کنید.' }), asyncHandler(login));
authRouter.get('/me', authenticate, asyncHandler(getMe));

authRouter.get('/users', authenticate, authorize('admin'), asyncHandler(getUsers));
authRouter.get('/users/:id', authenticate, authorize('admin'), asyncHandler(getUser));
authRouter.post('/users', authenticate, authorize('super_admin'), asyncHandler(createUserHandler));
authRouter.patch('/users/:id', authenticate, authorize('super_admin'), asyncHandler(updateUserHandler));
authRouter.delete('/users/:id', authenticate, authorize('super_admin'), asyncHandler(deleteUserHandler));

export default authRouter;
