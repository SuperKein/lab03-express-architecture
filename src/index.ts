import express, { Request, Response, NextFunction } from 'express';
import path from 'node:path';
import { requestLoggerMiddleware } from './middlewares/logger.middleware';
import { globalErrorHandler } from './middlewares/error.middleware';
import systemRouter from './routes/system.routes';
import itemsRouter from './routes/items.routes';
import { AppError } from './types/item.types';

const app = express();
const publicDirectory = path.join(process.cwd(), 'public');

app.use(express.static(publicDirectory));
app.use('/static', express.static(publicDirectory));

app.use(requestLoggerMiddleware);
app.use(express.json());

app.use('/api/v1/system', systemRouter);
app.use('/api/v1/items', itemsRouter);

app.use((_req: Request, _res: Response, next: NextFunction) => {
  next(new AppError('Route not found', 404));
});

app.use(globalErrorHandler);

const port = Number(process.env.PORT) || 3000;

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
