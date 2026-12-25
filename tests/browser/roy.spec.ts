import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.use({ baseURL: "http://localhost:4320" });

test("a message is sorted, and an unclear one asks you", async ({ page }) => {
  await page.goto("/");
  const message = page.getByLabel("Type a customer’s message");
  await message.fill("Nobody can check out. The whole shop is down.");
  await message.press("Enter");
  await expect(page.getByText("Urgent. Goes to: Dana’s phone, straight away.")).toBeAttached();
  await message.fill("Purple monkey Tuesday");
  await page.getByRole("button", { name: "Sort it" }).click();
  await page.getByRole("button", { name: "It’s Idea" }).click();
  await expect(page.getByText("Idea. Goes to: The product list.")).toBeAttached();
});

test("a drafted reply can be changed, sent and undone", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Ines Duarte/ }).click();
  await page.getByLabel(/Reply to Ines Duarte/).fill("Refunded.");
  await page.getByRole("button", { name: "Send reply" }).click();
  await expect(page.getByText("Sent to Ines")).toBeVisible();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByLabel(/Reply to Ines Duarte/)).toHaveValue("Refunded.");
});

test("the price follows the slider", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Messages a month").fill("0");
  await expect(page.getByText("for up to 500 messages a month")).toBeVisible();
});

test("starting free catches a bad email, and admits it is an example", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start free" }).first().click();
  await page.getByLabel("Work email").fill("dana@");
  await page.getByRole("button", { name: "Send my link" }).click();
  await expect(page.getByText("doesn’t look like an email address")).toBeVisible();
  await page.getByLabel("Work email").fill("dana@example.com");
  await page.getByRole("button", { name: "Send my link" }).click();
  await expect(page.getByText("nothing was sent or saved")).toBeVisible();
});

test("on a phone, the message you tap stays where you tapped it", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const row = page.getByRole("button", { name: /Marcus Bell/ });
  await row.evaluate((node) => node.scrollIntoView({ block: "center", behavior: "instant" }));
  const before = (await row.boundingBox())!.y;
  await row.click();
  await expect(page.getByLabel(/Reply to Marcus Bell/)).toBeVisible();
  await page.waitForTimeout(400);
  expect(Math.abs((await row.boundingBox())!.y - before)).toBeLessThan(3);
});

test("with reduced motion, every drawing is finished from the start", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator('[data-seen="waiting"]')).toHaveCount(0);
  expect(await page.evaluate(() => document.getAnimations().filter((one) => one.playState === "running").length)).toBe(0);
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`is accessible and fits a small phone, ${colorScheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}
