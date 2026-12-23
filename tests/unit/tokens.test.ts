import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { motionTokens } from "../../registry/components/motion-tokens";

const css = readFileSync("registry/components/foundation.css", "utf8");
const tokens = (selector: string) => {
  const block = css.slice(css.indexOf(`${selector} {`)).split("\n}")[0]!;
  return Object.fromEntries([...block.matchAll(/--splash-([\w-]+): ([^;]+);/g)].map((match) => [match[1]!, match[2]!]));
};

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const contrast = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light! + 0.05) / (dark! + 0.05);
};

describe.each([":root", '[data-theme="dark"]'])("contrast in %s", (selector) => {
  const theme = tokens(selector);
  const surfaces = ["background", "surface", "surface-raised"];

  it.each(["foreground", "muted-foreground", "accent", "success", "warning", "danger"])("%s text", (ink) => {
    for (const surface of surfaces) expect(contrast(theme[ink]!, theme[surface]!)).toBeGreaterThanOrEqual(4.5);
  });
  it("text on accent", () => {
    expect(contrast(theme["accent-foreground"]!, theme.accent!)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(theme.accent!, theme["accent-soft"]!)).toBeGreaterThanOrEqual(4.5);
  });
  it.each(["control-border", "focus"])("%s outline", (outline) => {
    for (const surface of surfaces) expect(contrast(theme[outline]!, theme[surface]!)).toBeGreaterThanOrEqual(3);
  });
});

it("uses the same durations in CSS and TypeScript", () => {
  const root = tokens(":root");
  for (const [name, seconds] of Object.entries(motionTokens.duration)) {
    expect(root[`duration-${name}`]).toBe(`${Math.round(seconds * 1000)}ms`);
    expect(seconds).toBeLessThanOrEqual(0.25);
  }
});

it("prefixes every token, so it can't restyle an app that already has its own", () => {
  const names = [...css.matchAll(/^\s+(--[\w-]+):/gm)].map((match) => match[1]);
  expect(names.length).toBeGreaterThan(0);
  expect(names.filter((name) => !name!.startsWith("--splash-"))).toEqual([]);
});
