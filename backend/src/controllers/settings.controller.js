import { getSettings, updateSettings } from '../repositories/settings.repository.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
import { logActivity } from '../services/logs.service.js';

export async function getSettingsHandler(request, response) {
  const settings = await getSettings();
  return successResponse(response, settings);
}

export async function updateSettingsHandler(request, response) {
  try {
    const body = request.body;
    const allowedFields = {
      hero: ['title', 'subtitle', 'kicker', 'images'],
      contact: ['phone', 'address', 'email'],
      socialLinks: ['instagram', 'telegram', 'whatsapp'],
      featuredProductIds: null,
    };
    if (!body || typeof body !== 'object' || Array.isArray(body) || Object.keys(body).some((key) => !(key in allowedFields))) {
      return errorResponse(response, 'ساختار تنظیمات معتبر نیست.', 400);
    }
    for (const [section, fields] of Object.entries(allowedFields)) {
      if (!(section in body)) continue;
      if (section === 'featuredProductIds') {
        if (!Array.isArray(body[section]) || body[section].length > 500 || body[section].some((id) => typeof id !== 'string' || id.length > 160)) {
          return errorResponse(response, 'فهرست محصولات ویژه معتبر نیست.', 400);
        }
        continue;
      }
      const values = body[section];
      if (!values || typeof values !== 'object' || Array.isArray(values) || Object.keys(values).some((key) => !fields.includes(key))) {
        return errorResponse(response, 'فیلد تنظیمات معتبر نیست.', 400);
      }
      for (const [key, value] of Object.entries(values)) {
        const isImageList = section === 'hero' && key === 'images';
        if (isImageList ? (!Array.isArray(value) || value.length > 30 || value.some((item) => typeof item !== 'string' || item.length > 2048)) : (typeof value !== 'string' || value.length > 2000)) {
          return errorResponse(response, 'مقدار تنظیمات معتبر نیست.', 400);
        }
      }
    }
    const settings = await updateSettings(body);
    await logActivity(request.user, 'update_settings', 'settings');
    return successResponse(response, settings);
  } catch {
    return errorResponse(response, 'خطا در به‌روزرسانی تنظیمات.', 500);
  }
}
