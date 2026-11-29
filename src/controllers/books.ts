import type { Request, Response } from "express";
import type { createBookService } from "../services/books.ts";
import { bookId, createBook, updateBook } from "../schemas/books.ts";

export function bookController(books: ReturnType<typeof createBookService>) {
  return {
    async list(_req: Request, res: Response) {
      res.json(await books.list());
    },
    async get(req: Request, res: Response) {
      res.json(await books.get(bookId.parse(req.params.id)));
    },
    async create(req: Request, res: Response) {
      const book = await books.create(createBook.parse(req.body));
      res.location(`/api/books/${book.id}`).status(201).json(book);
    },
    async update(req: Request, res: Response) {
      res.json(await books.update(bookId.parse(req.params.id), updateBook.parse(req.body)));
    },
    async remove(req: Request, res: Response) {
      await books.remove(bookId.parse(req.params.id));
      res.status(204).end();
    },
  };
}
