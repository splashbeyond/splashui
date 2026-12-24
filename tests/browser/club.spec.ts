import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.use({ baseURL: "http://localhost:4319" });

test("dragging the tide changes the depth and what it says", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Deep enough to get in")).toBeVisible();
  await page.getByRole("slider", { name: "Time of day" }).fill("14");
  await expect(page.getByText("Too shallow for the ladder")).toBeVisible();
});

test("you can join a swim, leave it and change your mind", async ({ page }) => {
  await page.goto("/swims/breakfast");
  await page.getByRole("button", { name: "Join the 7:00 swim" }).click();
  await expect(page.getByText("10 of 12")).toBeVisible();
  await page.getByRole("button", { name: "You’re in. Leave?" }).click();
  await expect(page.getByText("9 of 12")).toBeVisible();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByText("10 of 12")).toBeVisible();
});

test("a swim can’t be planned when the ladder doesn’t reach the water", async ({ page }) => {
  await page.goto("/swims");
  await page.getByRole("button", { name: "Plan a swim" }).click();
  await page.getByLabel("Name", { exact: true }).fill("Slack water social");
  const start = page.getByRole("slider", { name: "Start time" });
  await start.fill("15");
  await expect(page.getByText("Too shallow for the ladder")).toBeVisible();
  await page.getByRole("button", { name: "Plan swim", exact: true }).click();
  await expect(page.getByRole("link", { name: /Slack water social/ })).toBeHidden();
  await start.fill("9");
  await page.getByRole("button", { name: "Plan swim", exact: true }).click();
  await expect(page.getByRole("link", { name: /Slack water social/ })).toBeVisible();
});

test("an archived message comes back with undo", async ({ page }) => {
  await page.goto("/inbox");
  await page.getByRole("button", { name: "Archive", exact: true }).click();
  await expect(page.getByRole("button", { name: /Can you marshal/ }).first()).toBeHidden();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByRole("button", { name: /Can you marshal/ }).first()).toBeVisible();
});

test("a request can be answered where it is asked", async ({ page }) => {
  await page.goto("/inbox");
  await page.getByRole("button", { name: "I’ll take the kayak" }).click();
  await expect(page.getByText("2 of 2 marshals")).toBeVisible();
  await page.getByRole("button", { name: "Change" }).click();
  await expect(page.getByRole("button", { name: "I can’t" })).toBeVisible();
});

test("the poster follows the controls, and undo steps back", async ({ page }) => {
  await page.goto("/poster");
  await page.getByLabel("Headline").fill("Bring a towel");
  await expect(page.getByRole("img", { name: /^Poster: Bring a towel/ })).toBeVisible();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByRole("img", { name: /^Poster: The water is lovely/ })).toBeVisible();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download poster" }).click();
  expect((await download).suggestedFilename()).toBe("evening-loop-poster.svg");
});

for (const path of ["/", "/today", "/swims", "/swims?state=empty", "/swims?state=failed", "/swims?state=long", "/inbox?state=empty", "/evolution"]) {
  test(`${path} is accessible and fits a small phone`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}
