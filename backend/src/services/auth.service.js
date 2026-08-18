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
  const existing = await getUserByEmail('admin@sangehsan.ir');
  if (existing) {
    const hashed = await hashPassword('Admin12345!');
    if (existing.passwordHash === 'PLACEHOLDER') {
      const { updateUser } = await import('../repositories/users.repository.js');
      await updateUser(existing.id, { passwordHash: hashed });
      console.log('Admin password seeded.');
    }
    return existing;
  }
  const hashed = await hashPassword('Admin12345!');
  const user = {
    id: 'usr_super_admin',
    email: 'admin@sangehsan.ir',
    passwordHash: hashed,
    fullName: 'مدیر ارشد',
    role: 'super_admin',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  await createUser(user);
  console.log('Default admin user created: admin@sangehsan.ir / Admin12345!');
  return user;
}
