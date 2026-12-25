// Installs every component into fresh Next.js and Vite projects from a local copy of the registry, and the MCP server into an empty folder.
import { execFile } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { frameworks } from "../mcp/setup.mjs";
import { makeTheme } from "../mcp/theme.mjs";
import { componentNames, project, root } from "./registry.mjs";

const exec = promisify(execFile);
const only = process.argv[2];

const server = createServer(async (request, response) => {
  try {
    const body = await readFile(path.join(root, "public/r", path.basename(request.url)));
    response.setHeader("content-type", "application/json").end(body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const registryUrl = `http://127.0.0.1:${server.address().port}/{name}.json`;

const page = `${componentNames.map((name) => `import "@/components/${project.name}/${name}/${name}";`).join("\n")}
import { Button } from "@/components/${project.name}/button/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/${project.name}/dialog/dialog";
import { Switch } from "@/components/${project.name}/switch/switch";

export default function Page() {
  return (
    <main>
      <Switch aria-label="Sync" defaultChecked />
      <Dialog>
        <DialogTrigger><Button variant="primary">Invite</Button></DialogTrigger>
        <DialogContent title="Invite your team" />
      </Dialog>
    </main>
  );
}
`;

const targets = {
  async next(app) {
    await writeFile(path.join(app, "app/page.tsx"), page);
  },
  async vite(app) {
    for (const file of ["tsconfig.json", "tsconfig.app.json"]) {
      const config = path.join(app, file);
      const text = await readFile(config, "utf8");
      const paths = `"paths": { "@/*": ["./src/*"] }`;
      await writeFile(config, text.includes('"compilerOptions": {')
        ? text.replace('"compilerOptions": {', `"compilerOptions": {\n    ${paths},`)
        : text.replace("{", `{\n  "compilerOptions": { ${paths} },`));
    }
    await writeFile(path.join(app, "src/App.tsx"), page);
  },
};

/** The steps the MCP server gives people in start_project, taken from the same place. */
async function create(name, dir) {
  const { create: [command, ...args], files, root: entry, theme, themeImport } = frameworks[name];
  await exec(command, args, { cwd: dir });
  const app = path.join(dir, "app");
  await exec("npm", ["install", "--no-audit", "--no-fund"], { cwd: app });
  for (const [file, body] of Object.entries(files)) await writeFile(path.join(app, file), body);
  const config = path.join(app, "components.json");
  await writeFile(config, JSON.stringify({ ...JSON.parse(files["components.json"]), registries: { [`@${project.name}`]: registryUrl } }));
  await writeFile(path.join(app, theme), makeTheme({}).css);
  const main = path.join(app, entry);
  await writeFile(main, `import "@/components/${project.name}/foundation.css";\nimport "${themeImport}";\n${await readFile(main, "utf8")}`);
  await targets[name](app);
  return app;
}

/** Packs the server as npm would, installs it somewhere empty and asks it for its tools. */
async function packed() {
  const started = Date.now();
  const dir = await mkdtemp(path.join(tmpdir(), `${project.name}-package-`));
  const client = new Client({ name: "install-test", version: "1.0.0" });
  try {
    const { stdout } = await exec("npm", ["pack", "--json", "--pack-destination", dir], { cwd: root });
    const report = JSON.parse(stdout);
    const [{ filename }] = Array.isArray(report) ? report : Object.values(report);
    await writeFile(path.join(dir, "package.json"), "{}");
    await exec("npm", ["install", "--no-audit", "--no-fund", `./${filename}`], { cwd: dir });
    await client.connect(new StdioClientTransport({ command: path.join(dir, "node_modules/.bin", project.name), cwd: dir }));
    const { tools } = await client.listTools();
    for (const [name, args] of [["get_component", { names: componentNames.slice(0, 6), source: true }], ["get_rules", { topic: "motion" }], ["start_project", {}], ["make_theme", {}]]) {
      if ((await client.callTool({ name, arguments: args })).isError) throw new Error(`${name} failed in the installed package.`);
    }
    console.log(`package: installed and answered with ${tools.length} tools in ${Math.round((Date.now() - started) / 1000)}s`);
    await client.close();
    await rm(dir, { recursive: true, force: true });
  } catch (error) {
    console.error(`package: failed, kept at ${dir}\n${error.stdout ?? ""}\n${error.stderr ?? error.stack}`);
    process.exitCode = 1;
    await client.close();
  }
}

async function run(name) {
  const started = Date.now();
  const dir = await mkdtemp(path.join(tmpdir(), `${project.name}-${name}-`));
  try {
    const app = await create(name, dir);
    await exec("npx", ["--yes", "shadcn@latest", "add", "--yes", ...componentNames.map((item) => `@${project.name}/${item}`)], { cwd: app });
    await exec("npm", ["run", "build"], { cwd: app });
    console.log(`${name}: installed and built in ${Math.round((Date.now() - started) / 1000)}s`);
    await rm(dir, { recursive: true, force: true });
  } catch (error) {
    console.error(`${name}: failed, project kept at ${dir}\n${error.stdout ?? ""}\n${error.stderr ?? error.stack}`);
    process.exitCode = 1;
  }
}

await Promise.all((only ? [only] : [...Object.keys(targets), "package"]).map((name) => (name === "package" ? packed() : run(name))));
server.close();
