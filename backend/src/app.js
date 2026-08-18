import cors from 'cors';
import express from 'express';
import { existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { PORT, CLIENT_URL, IS_PRODUCTION, CLIENT_DIST_DIR } from './config/env.js';
import healthRouter from './routes/health.routes.js';
import productRouter from './routes/products.routes.js';
import orderRouter from './routes/orders.routes.js';
import adminRouter from './routes/admin.routes.js';
import uploadRouter from './routes/uploads.routes.js';
import inventoryRouter from './routes/inventory.routes.js';
import notFoundMiddleware from './middleware/notFound.middleware.js';
import errorMiddleware from './middleware/error.middleware.js';

const sourceDirectory = dirname(fileURLToPath(import.meta.url));
const uploadsDirectory = join(sourceDirectory, 'uploads');

const app = express();

if (!IS_PRODUCTION) {
  app.use(
    cors({
      origin: CLIENT_URL,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    }),
  );
  app.use((request, response, next) => {
    console.log(`${request.method} ${request.originalUrl}`);
    next();
  });
}

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use('/uploads', express.static(uploadsDirectory));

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
