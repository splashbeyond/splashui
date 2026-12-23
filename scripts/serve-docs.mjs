// Serves the static docs build the way a static host does.
import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { root } from "./registry.mjs";

const out = path.join(root, "apps/docs/out");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };
const isFile = (file) => existsSync(file) && statSync(file).isFile();

createServer((request, response) => {
  const url = path.normalize(decodeURIComponent(new URL(request.url, "http://localhost").pathname));
  const base = path.join(out, url === "/" ? "index" : url);
  const file = [base, `${base}.html`].find(isFile);
  if (!file) return response.writeHead(404).end();
  response.setHeader("content-type", types[path.extname(file)] ?? "text/plain; charset=utf-8").end(readFileSync(file));
}).listen(Number(process.argv[2] ?? 4318));
