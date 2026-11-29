import { spawn } from "node:child_process";
import { once } from "node:events";
import { createApp } from "../dist/app.js";

const server = createApp().listen(0, "127.0.0.1");
try {
  await once(server, "listening");
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const cli = spawn("postman", ["collection", "run", "postman/library.postman_collection.json",
    "--no-report-events", "--env-var", `baseUrl=${baseUrl}`], { stdio: "inherit" });
  const [exitCode] = await once(cli, "exit");
  if (exitCode !== 0) process.exitCode = 1;
} finally {
  await new Promise((resolve) => server.close(resolve));
}
