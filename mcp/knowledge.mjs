// Reads the repo, so the server always teaches what the library really does.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => readFileSync(path.join(root, file), "utf8");
const project = JSON.parse(read("project.json"));

export const patterns = JSON.parse(read("mcp/patterns.json"));
export const guides = { core: read("docs/rules.md"), craft: read("docs/craft.md"), motion: read("docs/motion.md") };
export const { version } = JSON.parse(read("package.json"));

export const components = readdirSync(path.join(root, "registry/components"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map(({ name }) => JSON.parse(read(`registry/components/${name}/${name}.contract.json`)));

export const installCommand = (names) => `npx shadcn@latest add ${names.map((name) => `${project.repo}/${name}`).join(" ")}`;

export function componentFiles(name) {
  const file = (suffix) => {
    const at = `registry/components/${name}/${name}${suffix}`;
    return existsSync(path.join(root, at)) ? read(at) : undefined;
  };
  // Shown with the paths people import from after installing.
  const forProject = (source) =>
    source?.replaceAll('from "./', `from "@/components/${project.name}/${name}/`).replaceAll('from "../', `from "@/components/${project.name}/`);
  const source = file(".tsx");
  // Every exported type, from its first line to the line that closes it.
  const types = [...source.matchAll(/^(?:export )?type [\s\S]*?;$(?=\n(?:\n|$|[a-z/]))/gm)].map(([type]) => type).join("\n\n");
  return { source, types, styles: file(".module.css"), examples: forProject(file(".examples.tsx")) };
}

/** The structure rules stay in one Markdown file that people can read. This turns it into data. */
export const structureRules = read("docs/unslop/mcp-structure-rules.md")
  .split(/^### (?=[A-F]\d+\. )/m)
  .slice(1)
  .map((block) => {
    const [, id, title] = /^([A-F]\d+)\. (.+)/.exec(block);
    const part = (name) => new RegExp(`\\*\\*${name}:\\*\\*\\s*([\\s\\S]*?)(?=\\n- \\*\\*|\\n\\n---|\\n#|$)`).exec(block)?.[1].trim();
    return { id, title: title.trim(), rule: part("Imperative"), slop: part("Slop"), craft: part("Craft"), exception: part("Exception") };
  });

export const ruleGroups = {
  A: "Page and screen structure",
  B: "Grouping information",
  C: "Flows, navigation and overlays",
  D: "States and stability",
  E: "Taking things away",
  F: "Interaction, motion and surfaces",
};

const common = new Set("a an and for from in into is it of on one or that the their this to when with something show give let people thing some".split(" "));
const stem = (word) => word.replace(/(ing|ed|es|s)$/, "");
const words = (text) => text.toLowerCase().match(/[a-z]+/g)?.filter((word) => !common.has(word)).map(stem) ?? [];

/** Matches a job in plain words. A match in `notFor` points to the better component instead. */
export function findComponents(job) {
  const wanted = new Set(words(job));
  const score = (text) => words(text).filter((word) => wanted.has(word)).length;
  const found = new Map();
  const add = (name, points, reason) => {
    if (points && components.some((component) => component.name === name) && points > (found.get(name)?.points ?? 0)) found.set(name, { points, reason });
  };
  for (const component of components) {
    add(component.name, score(component.job) * 2 + score(`${component.title} ${component.states.join(" ")}`), component.job);
    for (const { case: when, use } of component.notFor) add(use, score(when) * 2, `Better than ${component.name} for: ${when}`);
  }
  return [...found].sort(([, a], [, b]) => b.points - a.points).slice(0, 6).map(([name, { reason }]) => ({ name, reason }));
}
