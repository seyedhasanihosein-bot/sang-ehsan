import { getSettings, updateSettings } from '../repositories/settings.repository.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
import { logActivity } from '../services/logs.service.js';

export async function getSettingsHandler(request, response) {
  const settings = await getSettings();
  return successResponse(response, settings);
}

export async function updateSettingsHandler(request, response) {
  try {
    const settings = await updateSettings(request.body);
    await logActivity(request.user, 'update_settings', 'settings');
    return successResponse(response, settings);
  } catch {
    return errorResponse(response, 'خطا در به‌روزرسانی تنظیمات.', 500);
  }
}
