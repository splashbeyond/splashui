// Films one click in a real browser. A still picture can't show a jump, a flash or something covering the words as it slides.
import { launch } from "./check-page.mjs";

const FRAMES = 8;

/** Lays the frames out in one picture, using the browser that is already open. */
async function strip(browser, frames, phone) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 100 } });
  await page.setContent(
    `<style>body{margin:0;display:grid;grid-template-columns:repeat(${phone ? 8 : 4},1fr);gap:6px;background:#888;font:12px monospace}figure{margin:0;background:#fff;color:#000}img{display:block;width:100%}</style>${frames
      .map(({ at, data }) => `<figure><img src="data:image/jpeg;base64,${data}">${at}ms</figure>`)
      .join("")}`,
  );
  await page.waitForFunction(() => [...document.images].every((image) => image.complete));
  return page.screenshot({ type: "jpeg", quality: 78, fullPage: true });
}

async function find(page, name) {
  const roles = ["button", "link", "tab", "switch", "checkbox", "radio", "menuitem"];
  for (const exact of [true, false]) {
    for (const role of roles) {
      const target = page.getByRole(role, { name, exact }).filter({ visible: true }).first();
      if (await target.count()) return target;
    }
  }
  const words = page.getByText(name).filter({ visible: true }).first();
  if (await words.count()) return words;
  throw new Error(`Nothing on the page is called "${name}". Use the words people see on it, or its aria-label.`);
}

export async function filmClick({ url, click, fill = [], phone = false }) {
  if (!/^https?:$/.test(new URL(url).protocol)) throw new Error("Give an http or https address of a running page.");
  const browser = await launch();
  const open = async (reducedMotion) => {
    const context = await browser.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1280, height: 800 }, hasTouch: phone, isMobile: phone, reducedMotion });
    return context.newPage();
  };
  const prepare = async (page) => {
    const response = await page.goto(url, { waitUntil: "load", timeout: 20_000 });
    if (response && response.status() >= 400) throw new Error(`${url} answered ${response.status()}.`);
    await page.waitForTimeout(900);
    for (const { label, value } of fill) await page.getByLabel(label).first().fill(value, { timeout: 5000 });
    const target = await find(page, click);
    await target.evaluate((node) => node.scrollIntoView({ block: "center", behavior: "instant" }));
    await page.waitForTimeout(1000);
    return target;
  };
  try {
    const page = await open("no-preference");
    const target = click ? await prepare(page) : null;
    const session = await page.context().newCDPSession(page);
    const all = [];
    session.on("Page.screencastFrame", ({ data, metadata, sessionId }) => {
      all.push({ time: metadata.timestamp * 1000, data });
      session.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
    });
    await session.send("Page.startScreencast", { format: "jpeg", quality: 70, maxWidth: 800, maxHeight: 900 });
    if (target) {
      await page.waitForTimeout(150);
      const still = all.at(-1);
      all.length = 0;
      if (still) all.push({ ...still, before: true });
      await target.click({ timeout: 5000 });
    } else {
      await page.goto(url, { waitUntil: "load", timeout: 20_000 });
    }
    await page.waitForTimeout(1500);
    await session.send("Page.stopScreencast");

    // The first frame is the page before the click. Time starts at the first change.
    const moving = all.filter(({ before }) => !before);
    const start = moving[0]?.time ?? 0;
    const frames = all.map(({ time, data, before }) => ({ at: before ? 0 : Math.round(time - start), data }));
    const count = Math.min(FRAMES, frames.length);
    const kept = Array.from({ length: count }, (_, index) => frames[count === 1 ? 0 : Math.round((index * (frames.length - 1)) / (count - 1))]);
    const lasted = moving.length ? Math.round(moving.at(-1).time - start) : 0;

    let stillMoving = null;
    if (click) {
      const calm = await open("reduce");
      await (await prepare(calm)).click({ timeout: 5000 });
      stillMoving = await calm.evaluate(
        () =>
          document.getAnimations().filter((one) => {
            const { duration, iterations } = one.effect.getComputedTiming();
            const moves = one.effect.getKeyframes().some((frame) => ["transform", "translate", "scale", "rotate", "clipPath", "height", "width", "left", "top"].some((name) => name in frame));
            return moves && iterations !== Infinity && duration > 20;
          }).length,
      );
    }
    return { frames: frames.length, lasted, stillMoving, picture: kept.length ? await strip(browser, kept, phone) : null };
  } finally {
    await browser.close();
  }
}
