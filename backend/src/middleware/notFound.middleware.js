export default function notFoundMiddleware(request, response) {
  response.status(404).json({
    success: false,
    message: 'مسیر موردنظر پیدا نشد.',
  });
}
