import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";

export class HttpError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const handleError: ErrorRequestHandler = (error: unknown, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }
  if (error instanceof HttpError) {
    res.status(error.status).json({ error: { code: error.code, message: error.message } });
    return;
  }
  if (error instanceof ZodError) {
    const details = error.issues.map(({ path, message }) => ({ path: path.join("."), message }));
    res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Invalid request", details } });
    return;
  }
  if (error instanceof URIError && "status" in error && error.status === 400) {
    res.status(400).json({ error: { code: "INVALID_URL", message: "Malformed URL parameter" } });
    return;
  }
  if (error instanceof Error && "type" in error) {
    if (error.type === "entity.parse.failed") {
      res.status(400).json({ error: { code: "INVALID_JSON", message: "Malformed JSON body" } });
      return;
    }
    if (error.type === "entity.too.large") {
      res.status(413).json({ error: { code: "BODY_TOO_LARGE", message: "Request body is too large" } });
      return;
    }
    if (error.type === "charset.unsupported" || error.type === "encoding.unsupported") {
      res.status(415).json({ error: { code: "UNSUPPORTED_BODY", message: "Unsupported request body encoding" } });
      return;
    }
  }
  console.error(error);
  res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Unexpected server error" } });
};
