import { Router } from "express";
import { bookController } from "../controllers/books.ts";

export function bookRoutes(books: ReturnType<typeof bookController>) {
  const router = Router();
  router.get("/", books.list);
  router.get("/:id", books.get);
  router.post("/", books.create);
  router.patch("/:id", books.update);
  router.delete("/:id", books.remove);
  return router;
}
