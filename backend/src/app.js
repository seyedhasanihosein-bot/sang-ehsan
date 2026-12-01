import cors from 'cors';
import express from 'express';
import { existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { PORT, CLIENT_URL, IS_PRODUCTION, CLIENT_DIST_DIR, TRUST_PROXY } from './config/env.js';
import healthRouter from './routes/health.routes.js';
import productRouter from './routes/products.routes.js';
import orderRouter from './routes/orders.routes.js';
import adminRouter from './routes/admin.routes.js';
import uploadRouter from './routes/uploads.routes.js';
import inventoryRouter from './routes/inventory.routes.js';
import notFoundMiddleware from './middleware/notFound.middleware.js';
import errorMiddleware from './middleware/error.middleware.js';
import securityHeaders from './middleware/security.middleware.js';
import { createRateLimiter } from './middleware/rateLimit.middleware.js';

const sourceDirectory = dirname(fileURLToPath(import.meta.url));
const uploadsDirectory = join(sourceDirectory, 'uploads');

const app = express();
app.disable('x-powered-by');
if (TRUST_PROXY) app.set('trust proxy', 1);
app.use(securityHeaders);
app.use(cors({
  origin(origin, callback) {
    if (!origin || origin === CLIENT_URL) return callback(null, true);
    return callback(null, false);
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use('/api', createRateLimiter({ max: 300 }));

if (!IS_PRODUCTION) {
  app.use((request, response, next) => {
    console.log(`${request.method} ${request.originalUrl}`);
    next();
  });
}

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use('/uploads', express.static(uploadsDirectory, {
  fallthrough: true,
  setHeaders(response) {
    response.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('Content-Security-Policy', "default-src 'none'; sandbox");
    response.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  },
}));

app.get('/robots.txt', (request, response) => {
  response.type('text/plain').send('User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: https://sang-ehsan.com/sitemap.xml\n');
});
app.get('/sitemap.xml', (request, response) => {
  const urls = ['/', '/products', '/contact'];
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((path) => `<url><loc>https://sang-ehsan.com${path}</loc></url>`).join('')}</urlset>`;
  response.type('application/xml').send(xml);
});

app.use('/api/health', healthRouter);
app.use('/api/products', productRouter);
app.use('/api/orders', orderRouter);
app.use('/api/admin', adminRouter);
app.use('/api/admin/inventory', inventoryRouter);
app.use('/api/uploads', uploadRouter);

app.use('/api', notFoundMiddleware);

if (IS_PRODUCTION) {
  if (existsSync(CLIENT_DIST_DIR)) {
    app.use(express.static(CLIENT_DIST_DIR));

    app.get('*', (request, response) => {
      response.sendFile(join(CLIENT_DIST_DIR, 'index.html'));
    });
  } else {
    console.error(
      `Client build not found at ${CLIENT_DIST_DIR}. Run "npm run build" from the client directory.`,
    );
    app.get('*', (request, response) => {
      response.status(503).json({
        success: false,
        message: 'Client build is missing. Run "npm run build" before starting production.',
      });
    });
  }
}

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export { app, uploadsDirectory };
export default app;
