// Installs every component into fresh Next.js and Vite projects from a local copy of the registry.
import { execFile } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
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
  async next(dir) {
    await exec("npx", ["--yes", "create-next-app@latest", "app", "--ts", "--app", "--no-tailwind", "--no-eslint", "--no-src-dir", "--import-alias", "@/*", "--use-npm", "--disable-git", "--yes"], { cwd: dir });
    const app = path.join(dir, "app");
    await writeFile(path.join(app, "app/page.tsx"), page);
    const layout = path.join(app, "app/layout.tsx");
    await writeFile(layout, `import "@/components/${project.name}/foundation.css";\n${await readFile(layout, "utf8")}`);
    return { app, css: "app/globals.css", rsc: true };
  },
  async vite(dir) {
    await exec("npx", ["--yes", "create-vite@latest", "app", "--template", "react-ts", "--no-interactive"], { cwd: dir });
    const app = path.join(dir, "app");
    await exec("npm", ["install", "--no-audit", "--no-fund"], { cwd: app });
    await writeFile(path.join(app, "vite.config.ts"), `import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
});
`);
    for (const file of ["tsconfig.json", "tsconfig.app.json"]) {
      const config = path.join(app, file);
      const text = await readFile(config, "utf8");
      const paths = `"paths": { "@/*": ["./src/*"] }`;
      await writeFile(config, text.includes('"compilerOptions": {')
        ? text.replace('"compilerOptions": {', `"compilerOptions": {\n    ${paths},`)
        : text.replace("{", `{\n  "compilerOptions": { ${paths} },`));
    }
    await writeFile(path.join(app, "src/App.tsx"), `import "@/components/${project.name}/foundation.css";\n${page}`);
    return { app, css: "src/index.css", rsc: false };
  },
};

async function run(name) {
  const started = Date.now();
  const dir = await mkdtemp(path.join(tmpdir(), `${project.name}-${name}-`));
  try {
    const { app, css, rsc } = await targets[name](dir);
    await writeFile(path.join(app, "components.json"), JSON.stringify({
      $schema: "https://ui.shadcn.com/schema.json",
      style: "new-york",
      rsc,
      tsx: true,
      tailwind: { config: "", css, baseColor: "neutral", cssVariables: true },
      aliases: { components: "@/components", utils: "@/lib/utils", ui: "@/components/ui", lib: "@/lib", hooks: "@/hooks" },
      registries: { [`@${project.name}`]: registryUrl },
    }));
    await exec("npx", ["--yes", "shadcn@latest", "add", "--yes", ...componentNames.map((item) => `@${project.name}/${item}`)], { cwd: app });
    await exec("npm", ["run", "build"], { cwd: app });
    console.log(`${name}: installed and built in ${Math.round((Date.now() - started) / 1000)}s`);
    await rm(dir, { recursive: true, force: true });
  } catch (error) {
    console.error(`${name}: failed, project kept at ${dir}\n${error.stdout ?? ""}\n${error.stderr ?? error.stack}`);
    process.exitCode = 1;
  }
}

await Promise.all((only ? [only] : Object.keys(targets)).map(run));
server.close();
