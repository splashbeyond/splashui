import { readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd().endsWith("docs") ? "../.." : ".";
const file = (name: string, suffix: string) =>
  readFile(path.join(process.cwd(), root, `registry/components/${name}/${name}${suffix}.tsx`), "utf8");

export const readSource = (name: string) => file(name, "");

const spaced = (name: string) => name.replace(/(?!^)([A-Z])/g, (letter) => ` ${letter.toLowerCase()}`);

/** Splits an examples file into one entry for each example, in the order they were written. */
export async function readExamples(name: string) {
  const source = await file(name, ".examples");
  return source
    .split(/^(?=export function )/m)
    .slice(1)
    .map((code) => {
      const id = /^export function (\w+)/.exec(code)![1]!;
      return { id, title: spaced(id), code: code.trim() };
    });
}

/** The first example as a complete file, with only the imports it needs. */
export async function readUsage(name: string) {
  const source = await file(name, ".examples");
  const [before, first] = source.split(/^(?=export function )/m) as [string, string];
  const importLine = /^import ([\s\S]*?) from "(.+)";\n/gm;
  const setup = before.replace(importLine, "").replace(/^"use client";\n/m, "").trim();
  const body = [setup, first.trim()].filter(Boolean).join("\n\n");
  const imports = [...before.matchAll(importLine)].flatMap(([, names, from]) => {
    const used = names!
      .replace(/[{}]/g, "")
      .split(",")
      .map((word) => word.trim())
      .filter((word) => word && new RegExp(`\\b${word.replace(/^type /, "")}\\b`).test(body));
    const target = from!.replace(/^\.\//, `@/components/splashui/${name}/`).replace(/^\.\.\//, "@/components/splashui/");
    if (!used.length) return [];
    const line = `import { ${used.join(", ")} } from "${target}";`;
    return line.length > 100 ? `import {\n${used.map((word) => `  ${word},`).join("\n")}\n} from "${target}";` : line;
  });
  const client = source.startsWith('"use client"') ? '"use client";\n\n' : "";
  return `${client}${imports.join("\n")}\n\n${body}`;
}
