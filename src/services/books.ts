import { randomUUID } from "node:crypto";
import type { Book, BookUpdate, NewBook } from "../models/book.ts";
import { HttpError } from "../errors.ts";

export function createBookService() {
  const books = new Map<string, Book>();

  function find(id: string) {
    const book = books.get(id);
    if (!book) throw new HttpError(404, "BOOK_NOT_FOUND", "Book not found");
    return book;
  }

  return {
    async list() {
      return [...books.values()].sort((a, b) => a.id.localeCompare(b.id));
    },
    async get(id: string) {
      return find(id);
    },
    async create(input: NewBook) {
      const book = { id: randomUUID(), ...input };
      books.set(book.id, book);
      return book;
    },
    async update(id: string, changes: BookUpdate) {
      const book = { ...find(id), ...changes };
      books.set(id, book);
      return book;
    },
    async remove(id: string) {
      if (!books.delete(id)) throw new HttpError(404, "BOOK_NOT_FOUND", "Book not found");
    },
  };
}
