import { createApp } from "./app.ts";

const port = Number(process.env.PORT ?? 3000);
const server = createApp().listen(port, "127.0.0.1", () => {
  const address = server.address();
  if (address && typeof address === "object") {
    console.log(`Library API listening at http://127.0.0.1:${address.port}`);
  }
});
