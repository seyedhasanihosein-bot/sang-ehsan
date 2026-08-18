import { verifyToken } from '../services/auth.service.js';
import { getUserById } from '../repositories/users.repository.js';
import { ROLE_HIERARCHY } from '../config/auth.js';

export async function authenticate(request, response, next) {
  const header = request.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return response.status(401).json({ success: false, message: 'لطفاً وارد شوید.' });
  }
  const token = header.split(' ')[1];
  try {
    const decoded = verifyToken(token);
    const user = await getUserById(decoded.id);
    if (!user || !user.isActive) {
      return response.status(401).json({ success: false, message: 'حساب کاربری غیرفعال یا حذف شده است.' });
    }
    request.user = user;
    next();
  } catch {
    return response.status(401).json({ success: false, message: 'نشست منقضی شده، لطفاً دوباره وارد شوید.' });
  }
}

export function authorize(...allowedRoles) {
  return (request, response, next) => {
    const { role } = request.user;
    const permitted = allowedRoles.some((r) => {
      if (r === 'super_admin') return role === 'super_admin';
      if (r === 'admin') return role === 'super_admin' || role === 'admin';
      return role === r || role === 'super_admin';
    });
    if (!permitted) {
      return response.status(403).json({ success: false, message: 'شما به این بخش دسترسی ندارید.' });
    }
    next();
  };
}
