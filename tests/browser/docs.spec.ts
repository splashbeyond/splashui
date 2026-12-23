import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = ["/", "/docs", "/docs/spacing", "/docs/ai", "/components", "/components/button", "/components/dropdown-menu"];
test.use({ baseURL: "http://localhost:4318" });

for (const path of pages) {
  for (const theme of ["light", "dark"] as const) {
    test(`docs ${path} ${theme}: accessible, no errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
      page.on("pageerror", (error) => errors.push(error.message));
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await expect(page.locator("h1")).toHaveCount(1);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.slice(0, 4).map((node) => node.target) }))).toEqual([]);
      expect(errors).toEqual([]);
    });
  }

  test(`docs ${path} fits phones and tablets`, async ({ page }) => {
    await page.goto(path);
    for (const width of [320, 390, 768, 1024]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  });
}

test("spacing marks match the space that is really there", async ({ page }) => {
  await page.goto("/");
  const marks = page.locator("[class*=mark][style]");
  // Exactly the gaps that were chosen, with no leftover space from stretching.
  await expect.poll(async () => new Set(await marks.allTextContents())).toEqual(new Set(["4", "8", "12", "16", "32"]));
  const title = (await page.getByRole("heading", { name: "Share this project" }).boundingBox())!;
  const line = (await page.getByText("Everyone here can see new changes.").boundingBox())!;
  const mark = (await marks.filter({ hasText: /^4$/ }).boundingBox())!;
  expect(mark.x).toBeCloseTo(title.x, 0);
  expect(mark.y).toBeCloseTo(title.y + title.height, 0);
  expect(mark.y + mark.height).toBeCloseTo(line.y, 0);
  const toggle = page.getByRole("button", { name: "Show spacing, share settings" });
  await toggle.click();
  await expect(page.locator("[class*=mark][style]")).toHaveCount(0);
});

test("search opens from the keyboard and finds a component by its job", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("ControlOrMeta+k");
  await page.getByRole("searchbox").fill("copy a value");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/components\/copy-button$/);
});

test("the hero editor changes the poster", async ({ page }) => {
  await page.goto("/");
  const date = page.getByText("Sunday swim");
  await expect(date).toBeVisible();
  await page.getByRole("switch", { name: "Date and place" }).click();
  await expect(date).toHaveCount(0);
});

test("gallery tabs filter the components", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("tab", { name: /^Menus/ }).click();
  await expect(page.getByRole("tabpanel").first().locator("article")).toHaveCount(3);
});

test("a chosen heart is red and a chosen thumb is blue", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/components/reactions");
  await expect(page.getByRole("button", { name: /^Love/ })).toHaveCSS("color", "rgb(200, 16, 46)");
  await expect(page.getByRole("button", { name: /^Like/ })).toHaveCSS("color", "rgb(29, 78, 216)");
});

test("the test button goes in when pressed and comes back out", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "The test button" });
  await button.scrollIntoViewIfNeeded();
  const box = (await button.boundingBox())!;
  await page.mouse.move(box.x + 20, box.y + 20);
  await page.mouse.down();
  await expect(button).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 1)");
  await page.mouse.up();
  await expect(button).toHaveCSS("transform", "none");
  await button.focus();
  await page.keyboard.down("Enter");
  await expect(button).toHaveAttribute("data-pressed", "true");
  await page.keyboard.up("Enter");
  await expect(button).not.toHaveAttribute("data-pressed");
  await expect(page.getByText("pressed 2")).toBeVisible();
});

test("plain text files are served for AI tools", async ({ request }) => {
  for (const file of ["/llms.txt", "/llms-full.txt", "/rules.md", "/components/button.md", "/r/button.json"]) {
    expect((await request.get(file)).status(), file).toBe(200);
  }
});
