export default function errorMiddleware(error, request, response, next) {
  if (response.headersSent) return next(error);
  console.error(`${request.method} ${request.originalUrl}: ${error.message}`);
  const status = error.code === 'LIMIT_FILE_SIZE' ? 413 :
    error.code?.startsWith('LIMIT_') || error.type === 'entity.parse.failed' ? 400 :
      Number.isInteger(error.status) && error.status >= 400 && error.status < 500 ? error.status : 500;
  response.status(status).json({
    success: false,
    message: status === 413 ? 'حجم درخواست بیش از حد مجاز است.' : 'خطایی در پردازش درخواست رخ داد.',
  });
}
