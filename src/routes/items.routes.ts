
import { Router, Request, Response, NextFunction } from "express";
import { Item, AppError } from "../types/item.types.js";
import {
  requireStudentHeader,
  validateNewItem
} from "../middlewares/validator.middleware.js";

const router = Router();

let items: Item[] = [
  { id: 1, name: "Laptop", price: 25000 },
  { id: 2, name: "Keyboard", price: 2590 },
  { id: 3, name: "Mouse", price: 590 }
];

// GET all items
router.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    status: "success",
    data: items
  });
});

// GET item by ID
router.get("/:id", (req: Request, res: Response, next: NextFunction) => {
  const id = Number(req.params.id);
  const item = items.find((item) => item.id === id);

  if (!item) {
    return next(new AppError("Item not found", 404));
  }

  res.status(200).json({
    status: "success",
    data: item
  });
});

// POST new item
router.post(
  "/",
  requireStudentHeader,
  validateNewItem,
  (req: Request, res: Response) => {
    const newItem: Item = {
      id: items.length > 0
        ? Math.max(...items.map((item) => item.id)) + 1
        : 1,
      name: req.body.name,
      price: req.body.price
    };

    items.push(newItem);

    res.status(201).json({
      status: "success",
      data: newItem
    });
  }
);

// DELETE item
router.delete(
  "/:id",
  requireStudentHeader,
  (req: Request, res: Response, next: NextFunction) => {
    const id = Number(req.params.id);
    const itemIndex = items.findIndex((item) => item.id === id);

    if (itemIndex === -1) {
      return next(new AppError("Item not found", 404));
    }

    items.splice(itemIndex, 1);

    res.status(200).json({
      status: "success",
      message: "Item deleted successfully"
    });
  }
);

export default router;
