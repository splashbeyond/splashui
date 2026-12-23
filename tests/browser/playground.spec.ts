import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const audit = async (page: Page, skip: string[] = []) => {
  const { violations } = await new AxeBuilder({ page })
    .disableRules(skip)
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) }))).toEqual([]);
};
const dialog = (page: Page) => page.getByRole("dialog");
const settled = (page: Page) => expect(dialog(page)).toHaveCSS("opacity", "1");

for (const theme of ["light", "dark"]) {
  test(`${theme}: no accessibility violations, dialog closed and open`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type())) errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    await page.goto(`/?theme=${theme}`);
    await audit(page);
    await page.getByRole("button", { name: "Archive project" }).click();
    await settled(page);
    await audit(page);
    expect(errors).toEqual([]);
  });
}

for (const dir of ["ltr", "rtl"]) {
  test(`${dir}: fits a 320px screen`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto(`/?dir=${dir}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await page.getByRole("button", { name: "Read the terms" }).click();
    await settled(page);
    const box = (await dialog(page).boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(15);
    expect(box.x + box.width).toBeLessThanOrEqual(305);
    expect(box.y + box.height).toBeLessThanOrEqual(553);
  });
}

test("the switch thumb stays inside its track in both directions", async ({ page }) => {
  for (const dir of ["ltr", "rtl"]) {
    await page.goto(`/?dir=${dir}`);
    const control = page.getByRole("switch", { name: "Email me when someone replies" });
    const track = (await control.boundingBox())!;
    const thumb = (await control.locator("span").boundingBox())!;
    const [left, right] = [thumb.x - track.x, track.x + track.width - thumb.x - thumb.width];
    expect(Math.min(left, right)).toBeCloseTo(3, 0);
    expect(left > right).toBe(dir === "ltr");
  }
});

test("the dialog traps focus and hides the page behind it", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Archive project" }).focus();
  await page.keyboard.press("Enter");
  await settled(page);
  for (let i = 0; i < 5; i++) {
    await page.keyboard.press("Tab");
    expect(await dialog(page).evaluate((node) => node.contains(document.activeElement))).toBe(true);
  }
  await expect(page.getByRole("heading", { name: "SplashUI playground" })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Archive project" })).toBeFocused();
});

test("a long dialog opens at the top and scrolls by keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 800, height: 500 });
  await page.goto("/");
  await page.getByRole("button", { name: "Read the terms" }).click();
  await settled(page);
  expect(await dialog(page).evaluate((node) => node.scrollTop)).toBe(0);
  await page.keyboard.press("PageDown");
  await expect.poll(() => dialog(page).evaluate((node) => node.scrollTop)).toBeGreaterThan(0);
});

test("a dialog can be reopened while it is closing", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Archive project" });
  const handle = (await trigger.elementHandle())!;
  await trigger.click();
  await settled(page);
  const opacityWhenReopened = await handle.evaluate(async (button) => {
    const node = document.querySelector<HTMLElement>('[role="dialog"]')!;
    node.dataset.original = "true";
    node.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    let opacity = 1;
    while (opacity === 1) {
      await new Promise(requestAnimationFrame);
      opacity = Number(getComputedStyle(node).opacity);
    }
    (button as HTMLElement).click();
    return opacity;
  });
  expect(opacityWhenReopened).toBeGreaterThan(0);
  await settled(page);
  await expect(dialog(page)).toHaveAttribute("data-original", "true");
  expect(await dialog(page).evaluate((node) => node.contains(document.activeElement))).toBe(true);
});

test("reduced motion: nothing moves", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => {
    const seen: string[] = [];
    Object.assign(window, { seen });
    const watch = () => {
      const node = document.querySelector('[role="dialog"]');
      if (node) seen.push(getComputedStyle(node).transform);
      requestAnimationFrame(watch);
    };
    watch();
  });
  await page.getByRole("button", { name: "Archive project" }).click();
  await settled(page);
  const seen = await page.evaluate(() => (window as unknown as { seen: string[] }).seen);
  expect(seen.length).toBeGreaterThan(0);
  expect(new Set(seen)).toEqual(new Set(["none"]));
  const running = await page.evaluate(
    () => document.getAnimations().filter((animation) => animation.playState === "running").length,
  );
  expect(running).toBe(0);
});

test.describe("touch", () => {
  test.use({ hasTouch: true, isMobile: true });
  test("controls have a 44px tap area", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Coarse pointer emulation is Chromium only");
    await page.goto("/");
    const small = page.getByRole("button", { name: "Small", exact: true });
    await small.scrollIntoViewIfNeeded();
    const box = (await small.boundingBox())!;
    const hit = await page.evaluate(
      ([x, y]) => document.elementFromPoint(x!, y!)?.textContent,
      [box.x + box.width / 2, box.y - 5],
    );
    expect(box.height).toBe(32);
    expect(hit).toBe("Small");
  });
});

test("forced colours: the switch still shows its state", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Forced colours emulation is Chromium only");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/");
  const colour = (name: string) =>
    page.getByRole("switch", { name }).evaluate((node) => getComputedStyle(node).backgroundColor);
  expect(await colour("Email me when someone replies")).not.toBe(await colour("Public link is off"));
});

test("corners are continuous where the browser can draw them, and round where it can't", async ({ page }) => {
  await page.goto("/");
  const corner = (name: string) =>
    page.getByRole("button", { name, exact: true }).evaluate((node) => {
      const style = getComputedStyle(node);
      return {
        supported: CSS.supports("corner-shape", "superellipse(1.4)"),
        shape: style.getPropertyValue("corner-top-left-shape"),
        radius: style.borderTopLeftRadius,
      };
    });
  const { supported, shape, radius } = await corner("Medium");
  expect(radius).toBe(supported ? "12.5px" : "10px");
  if (supported) {
    expect(shape).toBe("superellipse(1.4)");
    expect((await corner("Get started")).shape).toMatch(/^(round|superellipse\(1\))$/);
  }
});

for (const theme of ["light", "dark"]) {
  for (const [name, role] of [
    ["File options", "menu"],
    ["Account menu, Ada Example, Available", "menu"],
    ["Actions for Weekly report", "menu"],
    ["Add reaction", "dialog"],
    ["Delete files", "group"],
  ] as const) {
    test(`${theme}: no accessibility violations with "${name}" open`, async ({ page }) => {
      await page.goto(`/?theme=${theme}`);
      await page.getByRole("button", { name, exact: true }).click();
      const layer = page.getByRole(role, role === "group" ? { name: "Delete 3 files?" } : {});
      await expect(layer).toHaveCSS("opacity", "1");
      if (role !== "menu") return audit(page);
      // Menus hide the page behind them. That is only safe if focus can't get there, so check it.
      for (const key of ["Tab", "Shift+Tab", "ArrowDown", "End", "Tab"]) {
        await page.keyboard.press(key);
        expect(await layer.evaluate((node) => node.contains(document.activeElement))).toBe(true);
      }
      await audit(page, ["aria-hidden-focus"]);
    });
  }
}

for (const dir of ["ltr", "rtl"]) {
  test(`${dir}: a short swipe opens the actions and a long one runs the last`, async ({ page }) => {
    await page.goto(`/?dir=${dir}`);
    const row = page.getByText("Weekly report", { exact: true });
    await row.scrollIntoViewIfNeeded();
    const swipe = async (distance: number) => {
      const box = (await row.boundingBox())!;
      const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
      const towardsStart = dir === "ltr" ? -1 : 1;
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x + towardsStart * distance, y, { steps: 12 });
      await page.mouse.up();
    };
    const start = (await row.boundingBox())!.x;
    await swipe(130);
    await expect.poll(async () => Math.round(Math.abs((await row.boundingBox())!.x - start))).toBe(152);
    await swipe(420);
    await expect(row).toHaveCount(0);
  });
}

test("the page-wide theme reveal ends on the new theme", async ({ page }) => {
  await page.goto("/");
  const root = page.locator("html");
  for (const [index, theme] of ["dark", "light"].entries()) {
    const button = page.getByRole("button", { name: "Dark theme", exact: true }).first();
    await button.click();
    await expect(root).toHaveAttribute("data-theme", theme);
    await expect(button).toHaveAttribute("aria-pressed", String(index === 0));
    await page.waitForTimeout(600);
  }
});
