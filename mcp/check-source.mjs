// Reads code without running it. Fast, but it can only see what is written down.
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const skip = new Set(["node_modules", "dist", "out", "build", ".next", ".git", "coverage", "splashui"]);
const kinds = /\.(tsx|jsx|css|html|vue|svelte|astro)$/;

function* walk(target) {
  if (statSync(target).isFile()) {
    if (kinds.test(target)) yield target;
    return;
  }
  for (const entry of readdirSync(target, { withFileTypes: true })) {
    if (!skip.has(entry.name)) yield* walk(path.join(target, entry.name));
  }
}

const ms = (value, unit) => (unit === "s" ? Number(value) * 1000 : Number(value));

const lineRules = [
  { id: "token-colour", severity: "warn", files: /css$/, test: (line) => !/^\s*--/.test(line) && /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch)\(/i.test(line), what: "A raw colour.", fix: "Name it once as a variable, then use the variable." },
  { id: "token-space", severity: "warn", files: /css$/, test: (line) => [...line.matchAll(/(?<=^\s*(?:padding|margin|gap|row-gap|column-gap)[a-z-]*:[^;]*?)(?<![-\d.])(\d+)px/g)].some(([, size]) => ![0, 1, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96].includes(Number(size))), what: "Spacing outside the scale.", fix: "Choose a gap by relationship: 4, 8, 16, 32 or 64px." },
  { id: "A3", severity: "error", files: /css$/, test: (line) => /font-weight:\s*(?:[6-9]00|bold)/.test(line), what: "Text heavier than 500.", fix: "Rank it with size and space." },
  { id: "motion-length", severity: "warn", files: /css$/, test: (line) => /transition|animation/.test(line) && !/infinite/.test(line) && [...line.matchAll(/(?<![\w-])(\d*\.?\d+)(ms|s)\b/g)].some(([, value, unit]) => ms(value, unit) > 250), what: "Interface motion longer than 250ms.", fix: "Shorten it, or explain what the extra time tells people." },
  { id: "transition-all", severity: "warn", files: /css$/, test: (line) => /transition:\s*all\b/.test(line), what: "Animates every property.", fix: "Name the properties that should move." },
  { id: "focus", severity: "error", files: /css$/, test: (line, next, before) => /outline:\s*(?:none|0)\b/.test(line) && !/:focus-visible|outline/.test(next) && !/:focus\b(?!-visible)|\[tabindex/.test(before), what: "Removes the focus ring.", fix: "Keep a visible :focus-visible style." },
  { id: "E2", severity: "error", files: /(tsx|jsx|html|vue|svelte|astro)$/, test: (line) => /\p{Extended_Pictographic}/u.test(line.replace(/[©®™]/g, "")), what: "An emoji used as an icon.", fix: "Use words, or one line icon set." },
  { id: "E8", severity: "error", files: /(tsx|jsx|html|vue|svelte|astro)$/, test: (line) => /lorem ipsum|\bfoo bar\b|john doe|jane doe|acme\b/i.test(line), what: "Filler content.", fix: "Write the real words, or a plausible example." },
  { id: "F7", severity: "warn", files: /css$/, test: (line) => /animation-delay:\s*(?:0?\.[2-9]\d*|1\.\d+)s/.test(line), what: "A slow staggered entrance delay.", fix: "Show content at once, or move only what the interaction explains." },
  { id: "F7", severity: "review", files: /(tsx|jsx|ts|js)$/, test: (line) => /textscramble|scrambletext|decode.*text/i.test(line), what: "Decorative text scramble.", fix: "Use plain copy at first paint." },
];

const ignored = (line, id) => new RegExp(`splashui-ignore ${id}: \\S`).test(line ?? "");

export function checkSource(paths, cwd = process.cwd()) {
  const findings = [];
  let count = 0;
  for (const given of paths) {
    const start = path.resolve(cwd, given);
    if (path.relative(cwd, start).startsWith("..")) throw new Error(`${given} is outside ${cwd}. Only files in this project can be checked.`);
    for (const file of walk(start)) {
      count += 1;
      const lines = readFileSync(file, "utf8").split("\n");
      lines.forEach((line, index) => {
        for (const rule of lineRules) {
          if (!rule.files.test(file) || ignored(lines[index - 1], rule.id)) continue;
          const before = lines.slice(Math.max(0, index - 6), index).join("\n");
          if (rule.test(line, lines.slice(index + 1, index + 4).join("\n"), before)) {
            findings.push({ rule: rule.id, severity: rule.severity, where: `${path.relative(cwd, file)}:${index + 1}`, what: rule.what, fix: rule.fix, evidence: line.trim().slice(0, 100) });
          }
        }
      });
    }
  }
  return { findings, count };
}
