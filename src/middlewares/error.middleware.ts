import { NextFunction, Request, Response } from 'express';
import { AppError } from '../types/item.types';

export function globalErrorHandler(
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message = err instanceof AppError ? err.message : 'Internal Server Error';

  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message,
    path: req.originalUrl,
    timestamp: new Date().toISOString(),
  });
}
