import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  readdirSync,
  unlinkSync,
  existsSync,
} from "node:fs";
import { fileURLToPath } from "node:url";
import path, { dirname } from "node:path";

import App from "./app.js";

// Define __dirname for module type
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const distPath = path.join(__dirname, "dist");

const shell = readFileSync(path.join(__dirname, "index.html"), "utf8");

const app = renderToStaticMarkup(createElement(App));
const html = shell.replace("<!-- ROOT -->", app);

if (!existsSync(distPath)) {
  // Create dir if it doesn't exist
  mkdirSync(distPath);
} else {
  // Clear directory content
  const files = readdirSync(distPath);

  for (const file of files) {
    unlinkSync(path.join(distPath, file));
  }
}

writeFileSync(path.join(distPath, "index.html"), html);
