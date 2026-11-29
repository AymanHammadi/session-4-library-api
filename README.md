# Session 4: Library book management API

An Express 5 and TypeScript REST API. Books are stored in a `Map`; restarting the server clears the catalog.

## Run locally

Use Node.js 24 or newer.

```sh
npm ci
npm run dev
```

The server listens at `http://127.0.0.1:3000`. Set `PORT` to change it. To run the compiled server, use `npm run build` followed by `npm start`.

## API

| Method | Path | Success |
| --- | --- | --- |
| GET | `/api/books` | `200`, array of books ordered by ID |
| GET | `/api/books/:id` | `200`, book |
| POST | `/api/books` | `201`, book and `Location` header |
| PATCH | `/api/books/:id` | `200`, updated book |
| DELETE | `/api/books/:id` | `204`, no body |

```sh
curl -i http://127.0.0.1:3000/api/books \
  -H 'Content-Type: application/json' \
  -d '{"title":"Kindred","author":"Octavia E. Butler","genre":"Science fiction"}'
```

Each book has an `id` (UUID), `title`, `author`, `genre`, and `available` (boolean). POST requires the three text fields and defaults `available` to `true`. PATCH accepts one or more of those four fields. Zod trims text and rejects blank or overlong strings, incorrect field types, and unknown fields. An invalid body or ID returns `400`; a valid ID for a missing book returns `404`. Errors use `{"error":{"code":"…","message":"…"}}`, with field details for Zod validation errors.

`src/routes/books.ts` maps HTTP requests to the controller. The controller validates inputs and calls the service, which owns the book catalog. `src/errors.ts` turns errors into JSON responses.

## Verification

`npm test` builds the app, starts a temporary server, and runs the [Postman collection](postman/library.postman_collection.json) using the Postman CLI with reporting disabled. You can also import the collection into the Postman desktop app and run it against `npm run dev`.

The collection passed 30 assertions covering all five endpoints, including invalid input, status codes, and missing books.

## AI use

OpenAI assisted with implementing the Express routes, book service, Zod schemas, and Postman tests. The verification above comes from running the collection against the local API.
