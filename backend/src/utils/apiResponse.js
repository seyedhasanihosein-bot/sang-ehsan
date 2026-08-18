export function successResponse(response, data, statusCode = 200) {
  return response.status(statusCode).json({
    success: true,
    data,
  });
}

export function errorResponse(response, message, statusCode = 500) {
  return response.status(statusCode).json({
    success: false,
    message,
  });
}
