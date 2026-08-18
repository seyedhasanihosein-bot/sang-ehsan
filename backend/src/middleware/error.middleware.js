import { IS_PRODUCTION } from '../config/env.js';

export default function errorMiddleware(error, request, response, next) {
  console.error(error);
  response.status(error.status || 500).json({
    success: false,
    message: IS_PRODUCTION
      ? 'An unexpected server error occurred.'
      : error.message || 'An unexpected server error occurred.',
  });
}
