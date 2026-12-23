// Redraws the README pictures from the built docs. Run `npm run docs:build` first.
import { spawn } from "node:child_process";
import path from "node:path";
import { chromium } from "@playwright/test";
import { root } from "./registry.mjs";

const cards = ["swipe-actions", "floating-button-group", "action-swap", "reactions", "confirm-morph", "icon-morph"];
const server = spawn("node", [path.join(root, "scripts/serve-docs.mjs"), "4320"], { stdio: "inherit" });
const browser = await chromium.launch();
try {
  await new Promise((resolve) => setTimeout(resolve, 500));
  for (const theme of ["light", "dark"]) {
    const save = (name) => ({ path: path.join(root, `.github/assets/${name}-${theme}.png`), omitBackground: true });
    const page = await browser.newPage({ viewport: { width: 1280, height: 1100 }, colorScheme: theme, deviceScaleFactor: 1.5 });
    await page.goto("http://localhost:4320/");
    await page.addStyleTag({ content: "header, footer { display: none !important } html, body { background: transparent !important }" });
    await page.locator("main > section").first().screenshot(save("banner"));
    for (const name of cards) {
      await page.locator("article", { has: page.locator(`a[href="/components/${name}"]`) }).locator("> div").screenshot(save(name));
    }
    await page.close();
  }
} finally {
  await browser.close();
  server.kill();
}
