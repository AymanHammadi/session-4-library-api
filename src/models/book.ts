export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  available: boolean;
}

export type NewBook = Omit<Book, "id">;
export type BookUpdate = Partial<NewBook>;
