// The steps from an empty folder to a page that works. scripts/test-install.mjs follows these too, so they are always true.
import { installCommand } from "./knowledge.mjs";

const componentsJson = (css, rsc) =>
  `${JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema.json",
      style: "new-york",
      rsc,
      tsx: true,
      tailwind: { config: "", css, baseColor: "neutral", cssVariables: true },
      aliases: { components: "@/components", utils: "@/lib/utils", ui: "@/components/ui", lib: "@/lib", hooks: "@/hooks" },
    },
    null,
    2,
  )}\n`;

export const frameworks = {
  vite: {
    create: ["npx", "--yes", "create-vite@latest", "app", "--template", "react-ts", "--no-interactive"],
    files: {
      "components.json": componentsJson("src/index.css", false),
      "vite.config.ts": `import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
});
`,
    },
    edits: ['Add `"paths": { "@/*": ["./src/*"] }` to `compilerOptions` in both tsconfig.json and tsconfig.app.json. Create `compilerOptions` if it is missing.', "Empty src/index.css and src/App.css. The starter styles fight the components."],
    root: "src/main.tsx",
    theme: "src/theme.css",
    themeImport: "./theme.css",
    script: "the <head> of index.html",
  },
  next: {
    create: ["npx", "--yes", "create-next-app@latest", "app", "--ts", "--app", "--no-tailwind", "--no-eslint", "--no-src-dir", "--import-alias", "@/*", "--use-npm", "--disable-git", "--yes"],
    files: { "components.json": componentsJson("app/globals.css", true) },
    edits: ["Empty app/globals.css and delete app/page.module.css. The starter styles fight the components.", "Add `suppressHydrationWarning` to the <html> element, because the script below sets its theme."],
    root: "app/layout.tsx",
    theme: "app/theme.css",
    themeImport: "./theme.css",
    script: "a <script dangerouslySetInnerHTML> in the <head> of app/layout.tsx",
  },
};

const base = `body {
  margin: 0;
  background: var(--splash-background);
  color: var(--splash-foreground);
  font-family: var(--splash-font-sans);
  font-size: var(--splash-text-base);
  line-height: var(--splash-text-base-line);
}

h1, h2, h3, p, ul, ol, dl, dd { margin: 0; padding: 0; }
h1, h2, h3, strong { font-weight: var(--splash-weight-medium); }`;

const themeScript = `document.documentElement.dataset.theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";`;

const fence = (lang, body) => `\`\`\`${lang}\n${body.trim()}\n\`\`\``;

export function setupGuide(framework, existing) {
  const { create, files, edits, root, theme, themeImport, script } = frameworks[framework];
  const steps = [
    !existing && `Create the project, then work inside it.\n${fence("bash", `${create.map((part) => (part.includes("*") ? `"${part}"` : part)).join(" ")}\ncd app\nnpm install`)}`,
    existing
      ? `The project needs React 19, TypeScript, the \`@/\` import path and a components.json. If one is missing, add it as shown here. Keep what is already there.\n${Object.entries(files).map(([name, body]) => `${name}\n${fence(name.endsWith("json") ? "json" : "ts", body)}`).join("\n")}`
      : `Write these files.\n${Object.entries(files).map(([name, body]) => `${name}\n${fence(name.endsWith("json") ? "json" : "ts", body)}`).join("\n")}`,
    !existing && edits.join("\n"),
    `Add the components you chose. This also adds the tokens.\n${fence("bash", installCommand(["button"]).replace("latest add", "latest add --yes"))}`,
    `Call make_theme and save its CSS as ${theme}. Under it, add the page basics:\n${fence("css", base)}`,
    `Import both at the top of ${root}, in this order.\n${fence("ts", `import "@/components/splashui/foundation.css";\nimport "${themeImport}";`)}`,
    `Set the theme before the first paint, in ${script}, so a dark page never flashes white.\n${fence("js", themeScript)}`,
    "Start the dev server, then call check_screen on its address before you build further.",
  ].filter(Boolean);
  return steps.map((step, index) => `${index + 1}. ${step}`).join("\n\n");
}
