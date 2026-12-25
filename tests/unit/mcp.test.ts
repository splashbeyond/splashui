// @vitest-environment node
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { mkdtempSync, writeFileSync } from "node:fs";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { afterAll, beforeAll, expect, it } from "vitest";

const client = new Client({ name: "test", version: "1.0.0" });
let site: Server;
let html = "";

beforeAll(async () => {
  await client.connect(new StdioClientTransport({ command: "node", args: ["mcp/server.mjs"] }));
  site = createServer((_, response) => response.setHeader("content-type", "text/html").end(html));
  await new Promise<void>((resolve) => site.listen(0, "127.0.0.1", resolve));
});
afterAll(async () => {
  await client.close();
  site.close();
});

const call = async (name: string, args: Record<string, unknown>) => {
  const result = await client.callTool({ name, arguments: args });
  const content = result.content as { type: string; text?: string }[];
  return { isError: result.isError, content, text: content.map((part) => part.text ?? "").join("\n") };
};
const url = () => `http://127.0.0.1:${(site.address() as AddressInfo).port}/`;

it("offers eight tools and tells the agent the order to use them", async () => {
  const { tools } = await client.listTools();
  expect(tools.map(({ name }) => name).sort()).toEqual(["check_screen", "film_click", "find_component", "get_component", "get_rules", "make_theme", "plan_screen", "start_project"]);
  expect(client.getInstructions()).toContain("Work in this order");
});

it.each([
  ["confirm deleting something", "confirm-morph"],
  ["turn a setting on or off", "switch"],
  ["choose a place from a known list", "select"],
  ["work with the page still visible", "drawer"],
])("finds a component for: %s", async (job, name) => {
  expect((await call("find_component", { job })).text).toContain(name);
});

it("gives examples people can paste, and every structure rule", async () => {
  const button = await call("get_component", { names: ["button"] });
  expect(button.text).toContain("npx shadcn@latest add splashbeyond/splashui/button");
  expect(button.text).toContain('from "@/components/splashui/button/button"');
  expect(button.text).toContain("export type ButtonProps");
  const rules = await call("get_rules", { topic: "structure" });
  expect(rules.text.match(/^## [A-F]\d+ /gm)).toHaveLength(48);
  const interaction = await call("get_rules", { topic: "structure", group: "F" });
  expect(interaction.text).toContain("F4");
  expect(interaction.text).toContain("safe-triangle");
});

it("makes a theme that can be read, whatever the colours", async () => {
  const plain = await call("make_theme", {});
  expect(plain.text).toContain("--splash-accent: #000000");
  const pale = await call("make_theme", { ground: "#fffdf5", ink: "#1b2a1f", accent: "#ffd400", meanings: [{ name: "late", hex: "#e81c30" }] });
  expect(pale.text).toContain("The accent moved from #ffd400");
  expect(pale.text).toContain("--colour-late: #e81c30");
  for (const [, light, dark] of pale.text.matchAll(/: ([\d.]+) light, ([\d.]+) dark/g)) {
    expect(Number(light)).toBeGreaterThanOrEqual(4.5);
    expect(Number(dark)).toBeGreaterThanOrEqual(4.5);
  }
  expect((await call("make_theme", { ground: "#ffffff", ink: "#999999" })).isError).toBe(true);
  expect((await call("make_theme", { ground: "#000000", ink: "#ffffff" })).text).toContain("dark_ground");
});

it("gives the steps for a new project, and fewer for one that exists", async () => {
  const fresh = await call("start_project", { framework: "next" });
  expect(fresh.text).toContain("create-next-app");
  expect(fresh.text).toContain("shadcn@latest add --yes splashbeyond/splashui/button");
  expect((await call("start_project", { framework: "vite", existing: true })).text).not.toContain("create-vite");
});

it("films a click, and notices movement that ignores reduced motion", async () => {
  html = `<!doctype html><html lang="en"><title>Film</title><style>p{transition:transform 200ms}</style><button onclick="document.querySelector('p').style.transform='translateX(200px)'">Move it</button><p>Here</p>`;
  const film = await call("film_click", { url: url(), click: "Move it" });
  expect(film.text).toMatch(/kept changing for \d+ms after the click/);
  expect(film.text).toContain("1 parts still move");
  expect(film.content.filter(({ type }) => type === "image")).toHaveLength(1);
  expect((await call("film_click", { url: url(), click: "Fly away" })).text).toContain('Nothing on the page is called "Fly away"');
}, 30_000);

it("asks about a screen with two jobs", async () => {
  expect((await call("plan_screen", { kind: "list", job: "Find a swim and pay for it" })).text).toContain("make two screens");
});

it("finds the usual slop on a page, and returns pictures", async () => {
  html = `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Slop</title><style>
    body{margin:0;font:16px/1.5 sans-serif} main{display:grid;gap:16px;padding:16px}
    .card{border:1px solid #ccc;border-radius:12px;padding:16px;min-width:200px;min-height:100px}
    .stripe{border-left:4px solid #2563eb} .eyebrow{text-transform:uppercase}
    h1{font-weight:800} </style><main><p class="eyebrow">Features</p><h1>Supercharge your workflow</h1>
    <button data-variant="primary">Go</button><button data-variant="primary" style="width:40px;overflow-wrap:anywhere">Start now</button>
    <div class="card stripe"><div class="card">Nested</div></div><p style="width:600px">wide</p><p style="position:relative">Below<span style="position:absolute;left:0;top:0">Above</span></p></main>`;
  const { text, content } = await call("check_screen", { url: url() });
  for (const rule of ["A1", "A3", "A4", "D7", "E1", "E5", "E6", "overlap", "squeezed"]) expect(text).toMatch(new RegExp(`\\*\\* ${rule}:`));
  expect(content.filter(({ type }) => type === "image")).toHaveLength(2);
}, 30_000);

it("stays quiet on a careful page, and respects a reason", async () => {
  html = `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Quiet</title><style>:root{color-scheme:light}body{margin:0;font:16px/1.5 sans-serif;background:#fff;color:#111}
    main{padding:16px} h1{font-weight:500}</style><main><h1>Sunday swim</h1><p>7:00 at the north pier.</p>
    <p data-splashui-ignore="A3: the club's name is set this way" style="font-weight:700">North Pier</p></main>`;
  const { text } = await call("check_screen", { url: url(), pictures: false });
  expect(text).toContain("0 errors, 0 warnings");
}, 30_000);

it("checks code in the project, and refuses to look outside it", async () => {
  const dir = mkdtempSync(path.join(process.cwd(), "node_modules/.mcp-test-"));
  writeFileSync(path.join(dir, "a.css"), ".a { font-weight: 700; padding: 13px; }\n/* splashui-ignore token-colour: brand print colour */\n.b { color: #123456; }\n.a {\n  padding: 13px;\n}\n");
  const found = await call("check_screen", { paths: [path.relative(process.cwd(), dir)] });
  expect(found.text).toContain("A3");
  expect(found.text).toContain("token-space");
  expect(found.text).not.toContain("token-colour:");
  expect((await call("check_screen", { paths: ["../"] })).isError).toBe(true);
});
