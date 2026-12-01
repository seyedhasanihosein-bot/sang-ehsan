import { loginUser, seedAdminUser } from '../services/auth.service.js';
import { getAllUsers, getUserById, getUserByEmail, createUser, updateUser, deleteUser } from '../repositories/users.repository.js';
import { hashPassword } from '../services/auth.service.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
import { randomUUID } from 'crypto';

export async function login(request, response) {
  const { email, password } = request.body;
  if (typeof email !== 'string' || typeof password !== 'string' || email.length > 254 || password.length > 200 || !email.trim() || !password) {
    return errorResponse(response, 'ایمیل و رمز عبور الزامی است.', 400);
  }
  const result = await loginUser(email.trim().toLowerCase(), password);
  if (result.error) {
    return errorResponse(response, result.error, 401);
  }
  return successResponse(response, result);
}

export async function getMe(request, response) {
  return successResponse(response, { user: request.user });
}

export async function getUsers(request, response) {
  const users = await getAllUsers();
  return successResponse(response, users);
}

export async function getUser(request, response) {
  const user = await getUserById(request.params.id);
  if (!user) return errorResponse(response, 'کاربر پیدا نشد.', 404);
  return successResponse(response, user);
}

export async function createUserHandler(request, response) {
  const { email, password, fullName, role } = request.body;
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || typeof password !== 'string' || password.length < 12 || password.length > 200 || typeof fullName !== 'string' || !fullName.trim() || fullName.length > 120 || (role !== undefined && !['admin', 'inventory_manager', 'sales_manager'].includes(role))) {
    return errorResponse(response, 'ایمیل، رمز عبور و نام الزامی است.', 400);
  }
  const existing = await getUserByEmail(email.trim().toLowerCase());
  if (existing) {
    return errorResponse(response, 'این ایمیل قبلاً ثبت شده است.', 409);
  }
  const passwordHash = await hashPassword(password);
  const user = {
    id: `usr_${randomUUID()}`,
    email: email.trim().toLowerCase(),
    passwordHash,
    fullName: fullName.trim(),
    role: role || 'admin',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  await createUser(user);
  const { passwordHash: _, ...safeUser } = user;
  return successResponse(response, safeUser, 201);
}

export async function updateUserHandler(request, response) {
  const { fullName, role, isActive, password } = request.body;
  if ((fullName !== undefined && (typeof fullName !== 'string' || !fullName.trim() || fullName.length > 120)) ||
      (role !== undefined && !['super_admin', 'admin', 'inventory_manager', 'sales_manager'].includes(role)) ||
      (isActive !== undefined && typeof isActive !== 'boolean') ||
      (password !== undefined && (typeof password !== 'string' || password.length < 12 || password.length > 200))) {
    return errorResponse(response, 'مقادیر واردشده معتبر نیستند.', 400);
  }
  const updates = {};
  if (fullName !== undefined) updates.fullName = fullName.trim();
  if (role !== undefined) updates.role = role;
  if (isActive !== undefined) updates.isActive = isActive;
  if (password) updates.passwordHash = await hashPassword(password);

  const user = await updateUser(request.params.id, updates);
  if (!user) return errorResponse(response, 'کاربر پیدا نشد.', 404);
  const { passwordHash, ...safeUser } = user;
  return successResponse(response, safeUser);
}

export async function deleteUserHandler(request, response) {
  const targetUser = await getUserById(request.params.id);
  if (!targetUser) return errorResponse(response, 'کاربر پیدا نشد.', 404);
  if (targetUser.role === 'super_admin') {
    const allUsers = await getAllUsers();
    const superAdminCount = allUsers.filter((u) => u.role === 'super_admin').length;
    if (superAdminCount <= 1) {
      return errorResponse(response, 'نمی‌توان آخرین مدیر ارشد را حذف کرد.', 400);
    }
  }
  const deleted = await deleteUser(request.params.id);
  if (!deleted) return errorResponse(response, 'کاربر پیدا نشد.', 404);
  return successResponse(response, { message: 'کاربر با موفقیت حذف شد.' });
}
