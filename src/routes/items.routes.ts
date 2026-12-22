import { Router } from 'express';
import { requireStudentHeader, validateNewItem } from '../middlewares/validator.middleware';
import { AppError, Item } from '../types/item.types';

const router = Router();

const items: Item[] = [
  { id: 1, name: 'Laptop', price: 32900 },
  { id: 2, name: 'Wireless Mouse', price: 790 },
];

router.get('/', (_req, res) => {
  res.status(200).json(items);
});

router.get('/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const item = items.find((entry) => entry.id === id);

  if (!item) {
    next(new AppError('Item not found', 404));
    return;
  }

  res.status(200).json(item);
});

router.post('/', requireStudentHeader, validateNewItem, (req, res) => {
  const { name, price } = req.body as { name: string; price: number };
  const nextId = items.reduce((highest, item) => Math.max(highest, item.id), 0) + 1;
  const item: Item = { id: nextId, name: name.trim(), price };

  items.push(item);
  res.status(201).json(item);
});

router.delete('/:id', requireStudentHeader, (req, res, next) => {
  const id = Number(req.params.id);
  const itemIndex = items.findIndex((item) => item.id === id);

  if (itemIndex === -1) {
    next(new AppError('Item not found', 404));
    return;
  }

  const [removedItem] = items.splice(itemIndex, 1);
  res.status(200).json(removedItem);
});

export default router;
