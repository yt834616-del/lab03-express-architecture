
import express, { Request, Response, NextFunction } from "express";
import path from "path";
import { AppError } from "./types/item.types.js";
import { requestLoggerMiddleware } from "./middlewares/logger.middleware.js";
import { globalErrorHandler } from "./middlewares/error.middleware.js";

import systemRouter from "./routes/system.routes.js";
import itemsRouter from "./routes/items.routes.js";

const app = express();
const PORT = 3000;

const publicPath = path.join(process.cwd(), "public");

// 1. Static files
app.use(express.static(publicPath));
app.use("/static", express.static(publicPath));

// 2. Request Logger
app.use(requestLoggerMiddleware);

// 3. JSON Parser
app.use(express.json());

// 4. Modular Routers
app.use("/api/v1/system", systemRouter);
app.use("/api/v1/items", itemsRouter);

// 5. 404 Not Found Handler
app.use((req: Request, res: Response, next: NextFunction) => {
next(new AppError("Route not found", 404));
});

// 6. Global Error Handler
app.use(globalErrorHandler);

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
 