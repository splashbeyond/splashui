import Ajv from "ajv";
import { existsSync } from "node:fs";
import path from "node:path";
import { buildRegistry, componentNames, hasStyles, read, readContract, root, serialise } from "./registry.mjs";

const problems = [];
const report = (file, message) => problems.push(`${file}\n  ${message}`);

const validate = new Ajv({ allErrors: true, strict: false }).compile(JSON.parse(read("registry/contract.schema.json")));
const catalogue = new Set(JSON.parse(read("registry/catalogue.json")));

const rawColour = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/i;
// Negative values overlap borders, which is geometry rather than spacing.
const rawSpace = /^\s*(?:padding|margin|gap|row-gap|column-gap)[a-z-]*:.*?(?<!-)\b[1-9]\d*(?:px|rem|em)\b/;

for (const name of componentNames) {
  const dir = `registry/components/${name}`;
  for (const suffix of ["tsx", "contract.json", "examples.tsx", "test.tsx"]) {
    if (!existsSync(path.join(root, dir, `${name}.${suffix}`))) report(`${dir}/${name}.${suffix}`, "Missing file.");
  }

  const contractFile = `${dir}/${name}.contract.json`;
  const contract = readContract(name);
  if (!validate(contract)) {
    for (const error of validate.errors) report(contractFile, `${error.instancePath || "/"} ${error.message}`);
  }
  if (contract.name !== name) report(contractFile, `Name should be "${name}".`);
  if (!catalogue.has(name)) report(contractFile, "Not in registry/catalogue.json.");
  for (const { use } of contract.notFor) {
    if (!catalogue.has(use)) report(contractFile, `notFor points to "${use}", which is not in the catalogue.`);
  }

  for (const suffix of hasStyles(name) ? ["tsx", "module.css"] : ["tsx"]) {
    const lines = read(`${dir}/${name}.${suffix}`).split("\n");
    lines.forEach((line, index) => {
      const ignored = (rule) => new RegExp(`splashui-ignore ${rule}: \\S`).test(lines[index - 1] ?? "");
      const at = `${dir}/${name}.${suffix}:${index + 1}`;
      if (rawColour.test(line) && !ignored("token-colour")) report(at, `token-colour: ${line.trim()}`);
      if (/border-radius: var\(--splash-radius-(?!full)/.test(line) && !(lines[index + 1] ?? "").includes("corner-shape")) {
        // The @supports block enlarges these radii, so they only look right on a continuous corner.
        report(at, "corner-shape: follow this radius with corner-shape: var(--splash-corner), or inherit it.");
      }
      if (rawSpace.test(line) && !ignored("token-space")) report(at, `token-space: ${line.trim()}`);
    });
  }
}

if (!existsSync(path.join(root, "registry.json")) || read("registry.json") !== serialise(buildRegistry({ hosted: false }))) {
  report("registry.json", "Out of date. Run npm run registry:build.");
}

for (const item of buildRegistry({ hosted: true }).items) {
  const built = `public/r/${item.name}.json`;
  if (!existsSync(path.join(root, built))) {
    report(built, "Missing. Run npm run registry:build.");
    continue;
  }
  const output = JSON.parse(read(built));
  for (const { path: source } of item.files) {
    if (output.files.find((entry) => entry.path === source)?.content !== read(source)) {
      report(built, `${source} is out of date. Run npm run registry:build.`);
    }
  }
}

if (problems.length) {
  console.error(`${problems.join("\n")}\n\n${problems.length} problems`);
  process.exit(1);
}
console.log(`${componentNames.length} components: contracts, tokens and registry are in order`);
