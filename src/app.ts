import express from "express";
import { bookController } from "./controllers/books.ts";
import { handleError, HttpError } from "./errors.ts";
import { bookRoutes } from "./routes/books.ts";
import { createBookService } from "./services/books.ts";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "16kb" }));
  app.use("/api/books", bookRoutes(bookController(createBookService())));
  app.use((_req, _res, next) => next(new HttpError(404, "ROUTE_NOT_FOUND", "Route not found")));
  app.use(handleError);
  return app;
}
