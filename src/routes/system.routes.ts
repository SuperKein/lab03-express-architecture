import { Router } from 'express';
import { AppError } from '../types/item.types';

const router = Router();

router.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    uptimeSeconds: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

router.get('/error-test', (_req, _res, next) => {
  next(new AppError('Demo server error', 500));
});

export default router;
