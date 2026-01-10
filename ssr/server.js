import fastify from "fastify";
import fastifyStatic from "@fastify/static";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path, { dirname } from "node:path";
import { renderToString } from "react-dom/server";
import { createElement } from "react";

import App from "./App.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const shell = readFileSync(path.join(__dirname, "dist", "index.html"), "utf8");

const app = fastify();
app.register(fastifyStatic, {
  root: path.join(__dirname, "dist"),
  prefix: "/",
});

// To allow for concurrent load of head, CSS styles, etc. and then the app
const parts = shell.split("<!-- ROOT -->");
app.get("/", (req, reply) => {
  try {
    // Flush the first part of the html (head tags)
    reply.raw.write(parts[0]);

    const reactApp = renderToString(createElement(App));
    // Then send the app
    reply.raw.write(reactApp);
    // Then send the rest of html
    reply.raw.write(parts[1]);
    reply.raw.end();
  } catch (error) {
    if (!reply.raw.headersSent) {
      reply.code(500).send({ error: error.message });
    }
  }
});

app.listen({
  port: 3000,
});
