import upload from '../middleware/upload.middleware.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

export function uploadFile(request, response) {
  if (!request.file) {
    return errorResponse(response, 'No file uploaded.', 400);
  }

  return successResponse(response, {
    filename: request.file.filename,
    url: `/uploads/${request.file.filename}`,
  });
}

export { upload };
