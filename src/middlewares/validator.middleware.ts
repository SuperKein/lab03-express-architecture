import { NextFunction, Request, Response } from 'express';
import { AppError } from '../types/item.types';

export function requireStudentHeader(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  const studentId = req.header('x-student-id');

  if (!studentId || studentId.trim().length === 0) {
    next(new AppError('Unauthorized: x-student-id header is required', 401));
    return;
  }

  next();
}

export function validateNewItem(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  const { name, price } = req.body as { name?: unknown; price?: unknown };

  if (
    typeof name !== 'string'
    || name.trim().length < 2
    || typeof price !== 'number'
    || !Number.isFinite(price)
    || price <= 0
  ) {
    next(new AppError('Bad Request: name must contain at least 2 characters and price must be greater than 0', 400));
    return;
  }

  next();
}
