import { Router } from 'express';

const healthRouter = Router();

healthRouter.get('/', (request, response) => {
  response.status(200).json({
    ok: true,
    service: 'sang-ehsan-api',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString(),
  });
});

export default healthRouter;
