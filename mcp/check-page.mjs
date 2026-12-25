// Opens the page in a real browser and measures what people would see.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { chromium } from "playwright-core";

const axeSource = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");

export async function launch() {
  const attempts = [{}, { channel: "chrome" }, { channel: "msedge" }];
  for (const options of attempts) {
    try {
      return await chromium.launch(options);
    } catch {
      // Try the next browser. The error below covers having none.
    }
  }
  throw new Error("No browser found. Install Chrome, or run: npx playwright-core install chromium");
}

/** Runs inside the page. */
function measure({ phone }) {
  const findings = [];
  const describe = (element) => {
    const text = (element.getAttribute("aria-label") ?? element.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 48);
    const id = element.id ? `#${element.id}` : "";
    return `<${element.tagName.toLowerCase()}${id}>${text ? ` "${text}"` : ""}`;
  };
  const ignored = (element, rule) => {
    const holder = element.closest(`[data-splashui-ignore*="${rule}:"]`);
    return Boolean(holder && new RegExp(`${rule}: ?\\S`).test(holder.dataset.splashuiIgnore));
  };
  const report = (rule, severity, element, what, fix) => {
    if (!element || !ignored(element, rule)) findings.push({ rule, severity, where: element ? describe(element) : "page", what, fix });
  };
  /** One finding for each problem, not for each element. */
  const reportAll = (rule, severity, elements, what, fix) => {
    const left = elements.filter((element) => !ignored(element, rule));
    if (left.length) report(rule, severity, left[0], left.length > 1 ? `${what} (${left.length} places)` : what, fix);
  };

  const visible = (element) => {
    const box = element.getBoundingClientRect();
    if (box.width < 2 || box.height < 2) return false;
    return element.checkVisibility({ opacityProperty: false, visibilityProperty: true }) && !element.closest('[aria-hidden="true"], [inert]');
  };
  const main = document.querySelector("main") ?? document.body;
  const all = [...document.querySelectorAll("body *")].filter((element) => !element.closest("svg, script, style, noscript, template"));
  const seen = all.filter(visible);
  const inMain = seen.filter((element) => main.contains(element));
  const style = new Map(seen.map((element) => [element, getComputedStyle(element)]));
  const ownText = (element) => [...element.childNodes].filter((node) => node.nodeType === 3).map((node) => node.textContent).join(" ").replace(/\s+/g, " ").trim();
  const texts = seen.filter((element) => ownText(element) && !element.matches("option"));
  const colour = (value) => {
    const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    context.fillStyle = value;
    context.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
    return { r, g, b, a, spread: Math.max(r, g, b) - Math.min(r, g, b) };
  };
  const px = (value) => Number.parseFloat(value) || 0;

  // A1 One job
  const headings = seen.filter((element) => element.matches("h1"));
  if (headings.length !== 1) report("A1", "error", headings[1] ?? null, `${headings.length} main headings.`, "Give the screen one h1 that names its job.");
  const primaries = inMain.filter((element) => element.matches('[data-variant="primary"], .btn-primary') && !element.closest('[role="dialog"]') && !ignored(element, "A1"));
  // The two halves of a split button are one action.
  const groups = new Set(primaries.map((element) => element.closest('[role="group"]') ?? element));
  if (groups.size > 1) report("A1", "error", [...groups][1], `${groups.size} primary buttons in one view.`, "Keep the main one and make the others secondary.");

  // A3 and E7 Type
  reportAll("A3", "error", texts.filter((element) => px(style.get(element).fontWeight) > 500), "Text heavier than 500.", "Rank it with size and space.");
  const probe = document.body.appendChild(document.createElement("span"));
  const scale = new Set(
    ["sm", "base", "lg", "xl", "title", "display"].flatMap((name) => {
      probe.style.fontSize = "";
      const before = getComputedStyle(probe).fontSize;
      probe.style.fontSize = `var(--splash-text-${name}, 0px)`;
      const size = getComputedStyle(probe).fontSize;
      return size === "0px" ? [] : [Math.round(px(size || before) * 10) / 10];
    }),
  );
  probe.remove();
  const sizes = new Map();
  for (const element of texts) {
    // Text at zero size is hidden on purpose, such as a name beside a logo.
    if (px(style.get(element).fontSize) === 0 || element.matches("input, textarea, select, sup, sub") || element.closest("[role=combobox]") || element.closest("[data-poster]")) continue;
    const size = Math.round(px(style.get(element).fontSize) * 10) / 10;
    sizes.set(size, [...(sizes.get(size) ?? []), element]);
  }
  if (scale.size) {
    for (const [size, elements] of sizes) if (![...scale].some((step) => Math.abs(step - size) < 0.6)) reportAll("E7", "error", elements, `${size}px text isn't on the type scale.`, "Use one of the --splash-text sizes.");
  } else if (sizes.size > 6) {
    report("E7", "warn", null, `${sizes.size} text sizes: ${[...sizes.keys()].sort((a, b) => a - b).join(", ")}px.`, "Choose five or six, with clear steps between them.");
  }

  // A4 Boxes
  const isCard = (element) => {
    const css = style.get(element);
    const box = element.getBoundingClientRect();
    if (box.width < 160 || box.height < 80 || element.matches("button, input, textarea, select, img, video, canvas, [role=dialog]")) return false;
    const bordered = ["Top", "Right", "Bottom", "Left"].every((side) => px(css[`border${side}Width`]) > 0 && colour(css[`border${side}Color`]).a > 0);
    return (bordered || css.boxShadow !== "none") && px(css.borderTopLeftRadius) >= 4;
  };
  const cards = inMain.filter(isCard);
  reportAll("A4", "error", cards.filter((card) => cards.some((other) => other !== card && other.contains(card))), "A box inside a box.", "Group with space, or keep only the outer edge.");

  // A6 Templates
  const rows = new Set(inMain.map((element) => element.parentElement));
  for (const parent of rows) {
    const same = [...parent.children].filter((child) => cards.includes(child));
    const shape = (element) => [...element.children].map((child) => child.tagName).join();
    if (same.length >= 3 && same.every((child) => Math.abs(child.offsetWidth - same[0].offsetWidth) < 3 && shape(child) === shape(same[0]))) {
      report("A6", "review", parent, `${same.length} equal boxes with the same content shape.`, "Size them by importance, or use a plain list.");
    }
  }

  // A7 Spacing
  const stacks = inMain.filter((element) => {
    const css = style.get(element);
    const down = css.display.includes("grid") || (css.display.includes("flex") && css.flexDirection.startsWith("column"));
    const kids = [...element.children].filter(visible);
    return down && px(css.rowGap) > 0 && kids.length > 1 && kids[1].getBoundingClientRect().top >= kids[0].getBoundingClientRect().bottom - 1;
  });
  const parentStack = (element) => {
    let parent = element.parentElement;
    while (parent && !stacks.includes(parent)) parent = parent.parentElement;
    return parent;
  };
  const gap = (element) => px(style.get(element).rowGap);
  reportAll("A7", "error", stacks.filter((element) => parentStack(element) && gap(element) > gap(parentStack(element)) + 1), "More space inside a group than around it.", "Make each level outward larger than the one inside it.");
  reportAll("A7", "error", stacks.filter((element) => {
    const one = parentStack(element);
    const two = one && parentStack(one);
    return two && gap(element) === gap(one) && gap(one) === gap(two);
  }), "Three levels share the same gap, so nothing looks related.", "Choose a gap by relationship: 4, 8, 16, 32 or 64px.");

  // A8 and A9 Reading
  const lines = (element) => Math.round(element.getBoundingClientRect().height / (px(style.get(element).lineHeight) || px(style.get(element).fontSize) * 1.4));
  const paragraphs = inMain.filter((element) => element.matches("p, li, dd, blockquote") && ownText(element).length > 60);
  reportAll("A8", "warn", paragraphs.filter((element) => style.get(element).textAlign === "center" && lines(element) > 2), "A long centred paragraph.", "Align it to the start.");
  reportAll("A9", "warn", paragraphs.filter((element) => lines(element) > 1 && element.textContent.length / lines(element) > 85), "Lines longer than about 85 characters.", "Limit the text to about 65 characters a line.");
  const titles = inMain.filter((element) => element.matches("h1, h2, h3"));
  if (titles.length > 3 && titles.filter((element) => style.get(element).textAlign === "center").length / titles.length > 0.6) report("A8", "review", titles[0], "Most headings are centred.", "Centre one deliberate moment and align the rest.");

  // C4 Interruptions
  const dialog = seen.find((element) => element.matches('[role="dialog"], dialog[open]'));
  if (dialog) report("C4", "error", dialog, "Something opened without being asked for.", "Wait until people ask for it.");

  // D1 Stability
  const shift = performance.getEntriesByType("layout-shift").concat(window.__shifts ?? []).filter((entry) => !entry.hadRecentInput).reduce((sum, entry) => sum + entry.value, 0);
  if (shift > 0.02) report("D1", "error", null, `The page moved while loading (${shift.toFixed(3)}).`, "Keep space for fonts, pictures and data before they arrive.");

  // E Decoration
  reportAll("E1", "error", seen.filter((element) => {
    const css = style.get(element);
    return px(css.borderInlineStartWidth) >= 2 && px(css.borderInlineStartWidth) > px(css.borderInlineEndWidth) && px(css.borderStartStartRadius) > 0 && colour(css.borderInlineStartColor).spread > 40;
  }), "A coloured stripe down one side of a rounded box.", "Say what the colour means in words.");
  reportAll("E2", "warn", seen.filter((element) => {
    const css = style.get(element);
    const box = element.getBoundingClientRect();
    return element.children.length === 1 && element.firstElementChild.matches("svg") && !element.closest("button, a, label, [role=button]") && box.width >= 28 && box.width <= 72 && Math.abs(box.width - box.height) < 4 && px(css.borderTopLeftRadius) > 3 && colour(css.backgroundColor).a > 0;
  }), "An icon in a tinted box.", "Let the words do the work, or use a plain icon.");
  reportAll("E3", "warn", seen.filter((element) => {
    const shadow = style.get(element).boxShadow;
    if (shadow === "none") return false;
    return (shadow.match(/(?:rgba?|oklch|oklab|color)\([^)]*\)(?=[^,]*?\b(?:[2-9]\d|\d{3})px)/g) ?? []).some((value) => colour(value).a > 20 && colour(value).spread > 60);
  }), "A coloured glow.", "Use a small neutral shadow, or none.");
  reportAll("E3", "warn", texts.filter((element) => style.get(element).webkitBackgroundClip === "text"), "Text filled with a gradient.", "Use one ink.");
  reportAll("E5", "warn", texts.filter((element) => {
    const text = ownText(element);
    const next = element.nextElementSibling;
    const capitals = style.get(element).textTransform === "uppercase" || (text.length > 3 && text === text.toUpperCase() && /[A-Z]{4}/.test(text));
    return capitals && text.length < 40 && next?.matches("h1, h2, h3");
  }), "Small capitals above a heading.", "Let the heading say it.");
  reportAll("apostrophe", "warn", texts.filter((element) => px(style.get(element).fontSize) >= 24 && /\w'\w/.test(ownText(element))), "A straight apostrophe in large type.", "Use a curly one: ’.");
  const hype = /\b(supercharge|unlock|seamless(?:ly)?|effortless(?:ly)?|elevate|revolutioni[sz]e|game.?chang\w+|cutting.edge|next.level|unleash|empower|streamline|all.in.one|AI.powered)\b/i;
  reportAll("E6", "warn", texts.filter((element) => hype.test(ownText(element))), "A word any product could use.", "Say exactly what happens.");
  reportAll("E6", "warn", texts.filter((element) => element.matches("h1, h2, h3, button, a") && ownText(element).endsWith("!")), "An exclamation mark on a heading or button.", "Say it plainly.");
  reportAll("E8", "error", texts.filter((element) => /lorem ipsum|\[(?:name|x|placeholder|your [^\]]+)\]/i.test(ownText(element))), "Filler text.", "Write the real words.");
  reportAll("hidden-content", "warn", inMain.filter((element) => Number(style.get(element).opacity) < 0.05 && ownText(element).length > 3 && !element.closest("[aria-hidden]")), "Text that can't be seen until something animates it in.", "Show it from the start.");

  const looksNumeric = (text) => /[$€£]\s*\d+/.test(text) || /\d{4,}/.test(text) || /^\s*[\d,.]+\s*$/.test(text);
  reportAll("F2", "warn", texts.filter((element) => looksNumeric(ownText(element)) && !style.get(element).fontVariantNumeric.includes("tabular")), "A number without tabular figures.", "Add font-variant-numeric: tabular-nums so digits don't shift.");
  const mainCss = style.get(main);
  if (mainCss.backdropFilter !== "none") {
    report("F6", "warn", main, "The main workspace uses backdrop blur.", "Keep frosted glass on secondary chrome; make the canvas solid.");
  }

  // Legibility. Compares the lines of text themselves, not the boxes around them.
  const seenPart = (element, box) => {
    // Text past a line limit, a cut-off end or a scrolling edge has a place, but nobody sees it.
    let { left, right, top, bottom } = box;
    for (let at = element; at && at !== document.body; at = at.parentElement) {
      if (getComputedStyle(at).overflowX === "visible" || getComputedStyle(at).display === "inline") continue;
      const edge = at.getBoundingClientRect();
      [left, right] = [Math.max(left, edge.left), Math.min(right, edge.right)];
      if ((top + bottom) / 2 > edge.bottom || (top + bottom) / 2 < edge.top) return null;
    }
    return right - left > 4 ? { left, right, top, bottom, width: right - left, height: bottom - top } : null;
  };
  const lineBoxes = texts.flatMap((element) => {
    const range = document.createRange();
    return [...element.childNodes].filter((node) => node.nodeType === 3 && node.textContent.trim()).flatMap((node) => {
      range.selectNodeContents(node);
      // A line's box is taller than its letters, most of all in large tight type.
      return [...range.getClientRects()].filter((box) => box.width > 4 && box.height > 4).map((box) => seenPart(element, box)).filter(Boolean).map(({ left, right, top, height }) => ({ element, box: { left, right, width: right - left, top: top + height * 0.2, bottom: top + height * 0.82, height: height * 0.62 } }));
    });
  });
  const crossing = (a, b) => {
    const across = Math.min(a.right, b.right) - Math.max(a.left, b.left);
    const down = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    return across > 3 && down > Math.min(a.height, b.height) * 0.35;
  };
  const layer = (element) => element.closest('[role="dialog"], [role="menu"], header, nav, [data-radix-popper-content-wrapper]');
  const collisions = new Map();
  for (let i = 0; i < lineBoxes.length; i += 1) {
    for (let j = i + 1; j < lineBoxes.length; j += 1) {
      const [a, b] = [lineBoxes[i], lineBoxes[j]];
      if (a.element === b.element || layer(a.element) !== layer(b.element) || !crossing(a.box, b.box)) continue;
      collisions.set(b.element, a.element);
    }
  }
  const [under] = [...collisions].find(([element]) => !ignored(element, "overlap"))?.slice(1) ?? [];
  reportAll("overlap", "error", [...collisions.keys()], `Text on top of other text: ${under ? describe(under) : ""}.`, "Give each its own space at this width.");
  const drawing = (under) => {
    const svg = under.closest("svg");
    return svg && svg.clientWidth > 48 && under.matches("path, rect, circle, ellipse, polygon");
  };
  const inkOver = lineBoxes.filter(({ element, box }) => {
    if (element.closest("svg") || box.bottom < 0 || box.top > innerHeight) return false;
    const points = [0.03, 0.2, 0.4, 0.6, 0.8, 0.97].map((part) => document.elementsFromPoint(box.left + box.width * part, box.top + box.height / 2).find(drawing));
    return points.some(Boolean) && !points.every(Boolean);
  }).map(({ element }) => element);
  reportAll("edge", "review", inkOver, "Text that runs across the edge of a drawing.", "Move it fully onto one side, so it reads the same all the way along.");

  // A short label on two lines means its button was squeezed.
  reportAll("squeezed", "error", texts.filter((element) => {
    if (!element.closest("button, [role=button], [role=tab]") || element.closest("[role=listbox], label")) return false;
    const text = ownText(element);
    const tops = new Set(lineBoxes.filter((line) => line.element === element).map((line) => Math.round(line.box.top)));
    return text.length < 24 && tops.size > 1;
  }), "A short button label broken over two lines.", "Give the button room, or let the text beside it wrap first.");

  // Size and reach
  // A phone zooms out to fit a page that is too wide, so innerWidth would hide the problem.
  const width = document.documentElement.clientWidth;
  const over = document.documentElement.scrollWidth - width;
  if (over > 0) report("D7", "error", seen.filter((element) => element.getBoundingClientRect().right > width + 1).at(-1) ?? null, `The page is ${over}px too wide.`, "Let columns shrink with minmax(0, 1fr), and wrap or shorten long text.");
  if (phone) {
    if (!document.querySelector('meta[name="viewport"]')) report("viewport", "error", null, "Phones show the desktop page, shrunk.", 'Add <meta name="viewport" content="width=device-width, initial-scale=1">.');
    reportAll("tap-size", "warn", seen.filter((element) => {
      if (!element.matches("button, a, input, select, [role=button], [role=switch], [role=tab]") || element.closest("p, li:not(nav li), dd")) return false;
      const box = element.getBoundingClientRect();
      const after = getComputedStyle(element, "::after");
      const reach = after.content !== "none" && after.position === "absolute" ? Math.max(box.height, box.height - px(after.top) - px(after.bottom)) : box.height;
      const label = element.closest("label")?.getBoundingClientRect().height ?? 0;
      return Math.max(reach, label) < 32;
    }), "A control under 32px tall on a phone.", "Aim for 44px of height to tap.");
  }
  return findings;
}

async function accessibility(page) {
  await page.evaluate(axeSource);
  const { violations } = await page.evaluate(() => globalThis.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }));
  return violations.map(({ id, help, nodes }) => ({
    rule: `a11y ${id}`,
    severity: "error",
    where: nodes[0].target.join(" "),
    what: nodes.length > 1 ? `${help}. (${nodes.length} places)` : `${help}.`,
    fix: nodes[0].failureSummary.split("\n").slice(1, 2).join("").trim(),
  }));
}

const views = [
  { name: "desktop light", width: 1440, height: 900, colorScheme: "light", picture: true },
  { name: "desktop dark", width: 1440, height: 900, colorScheme: "dark" },
  { name: "phone light", width: 390, height: 844, colorScheme: "light", phone: true, picture: true },
  { name: "smallest phone", width: 320, height: 640, colorScheme: "dark", phone: true },
];

export async function checkPage(url) {
  if (!/^https?:$/.test(new URL(url).protocol)) throw new Error("Give an http or https address of a running page.");
  const browser = await launch();
  try {
    const results = await Promise.all(
      views.map(async (view) => {
        const context = await browser.newContext({ viewport: view, colorScheme: view.colorScheme, isMobile: view.phone, hasTouch: view.phone });
        const page = await context.newPage();
        await page.addInitScript(() => {
          window.__shifts = [];
          new PerformanceObserver((list) => window.__shifts.push(...list.getEntries())).observe({ type: "layout-shift", buffered: true });
        });
        const errors = [];
        page.on("pageerror", (error) => errors.push(error.message));
        const response = await page.goto(url, { waitUntil: "load", timeout: 20_000 });
        if (response && response.status() >= 400) throw new Error(`${url} answered ${response.status()}.`);
        await page.waitForTimeout(900);
        const picture = view.picture ? await page.screenshot({ type: "jpeg", quality: 72 }) : null;
        const found = [
          ...(await page.evaluate(measure, { phone: Boolean(view.phone) })),
          ...(await accessibility(page)),
          ...errors.map((message) => ({ rule: "script-error", severity: "error", where: "page", what: message.slice(0, 200), fix: "Fix the error first." })),
        ];
        await context.close();
        return { view: view.name, found, picture };
      }),
    );
    // The same problem in several views is one finding.
    const findings = new Map();
    for (const { view, found } of results) {
      for (const finding of found) {
        const key = `${finding.rule}|${finding.where}|${finding.what.replace(/\(.*?\)|\d+/g, "")}`;
        if (findings.has(key)) findings.get(key).views.push(view);
        else findings.set(key, { ...finding, views: [view] });
      }
    }
    return { findings: [...findings.values()], pictures: results.filter(({ picture }) => picture).map(({ view, picture }) => ({ view, picture })) };
  } finally {
    await browser.close();
  }
}
