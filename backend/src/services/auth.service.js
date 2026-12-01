import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { randomUUID } from 'crypto';
import { JWT_SECRET, JWT_EXPIRES_IN } from '../config/auth.js';
import { getUserByEmail, createUser } from '../repositories/users.repository.js';

export async function hashPassword(password) {
  return bcrypt.hash(password, 12);
}

export async function comparePassword(password, hash) {
  return bcrypt.compare(password, hash);
}

export function generateToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN },
  );
}

export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

export async function loginUser(email, password) {
  const user = await getUserByEmail(email);
  if (!user) {
    return { error: 'ایمیل یا رمز عبور اشتباه است.' };
  }
  if (!user.isActive) {
    return { error: 'حساب کاربری شما غیرفعال شده است.' };
  }
  const isValid = await comparePassword(password, user.passwordHash);
  if (!isValid) {
    return { error: 'ایمیل یا رمز عبور اشتباه است.' };
  }
  const token = generateToken(user);
  const { passwordHash, ...safeUser } = user;
  return { token, user: safeUser };
}

export async function seedAdminUser() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@sangehsan.ir').trim().toLowerCase();
  const initialPassword = process.env.ADMIN_PASSWORD;
  const existing = await getUserByEmail(adminEmail);
  if (existing) {
    if (existing.passwordHash === 'PLACEHOLDER') {
      if (process.env.NODE_ENV === 'production' && (!initialPassword || initialPassword.length < 12)) {
        throw new Error('Set ADMIN_PASSWORD to securely initialize the administrator account.');
      }
      const hashed = await hashPassword(initialPassword || 'Admin12345!');
      const { updateUser } = await import('../repositories/users.repository.js');
      await updateUser(existing.id, { passwordHash: hashed });
      console.log('Admin password seeded.');
    }
    return existing;
  }
  if (process.env.NODE_ENV === 'production' && (!initialPassword || initialPassword.length < 12)) {
    throw new Error('Production requires ADMIN_PASSWORD with at least 12 characters to seed the first administrator.');
  }
  const hashed = await hashPassword(initialPassword || 'Admin12345!');
  const user = {
    id: 'usr_super_admin',
    email: adminEmail,
    passwordHash: hashed,
    fullName: 'مدیر ارشد',
    role: 'super_admin',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  await createUser(user);
  console.log('Initial administrator account created.');
  return user;
}
