import { randomBytes } from 'crypto';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import upload from '../middleware/upload.middleware.js';
import { allowedTypes, uploadsDirectory } from '../middleware/upload.middleware.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

function hasValidSignature(mimeType, buffer) {
  if (mimeType === 'image/jpeg') return buffer.length > 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if (mimeType === 'image/png') return buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (mimeType === 'image/gif') return ['GIF87a', 'GIF89a'].includes(buffer.subarray(0, 6).toString('ascii'));
  if (mimeType === 'image/webp') return buffer.subarray(0, 4).toString('ascii') === 'RIFF' && buffer.subarray(8, 12).toString('ascii') === 'WEBP';
  return false;
}

export async function uploadFile(request, response) {
  if (!request.file) {
    return errorResponse(response, 'فقط تصاویر JPEG، PNG، WebP یا GIF مجاز هستند.', 400);
  }

  if (!hasValidSignature(request.file.mimetype, request.file.buffer)) {
    return errorResponse(response, 'محتوای فایل با نوع تصویر اعلام‌شده سازگار نیست.', 400);
  }

  const filename = `${Date.now()}-${randomBytes(12).toString('hex')}${allowedTypes.get(request.file.mimetype)}`;
  await writeFile(join(uploadsDirectory, filename), request.file.buffer, { flag: 'wx' });

  return successResponse(response, {
    filename,
    url: `/uploads/${filename}`,
  });
}

export { upload };
