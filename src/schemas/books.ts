import { z } from "zod";

const label = z.string().trim().min(1).max(200).refine((text) => !text.includes("\0"), {
  message: "Text cannot contain null characters",
});
const fields = z.strictObject({
  title: label,
  author: label,
  genre: label,
  available: z.boolean(),
});

export const bookId = z.uuid().transform((id) => id.toLowerCase());
export const createBook = fields.extend({ available: z.boolean().default(true) });
export const updateBook = fields.partial().refine((body) => Object.keys(body).length > 0, {
  message: "Provide at least one field to update",
});
