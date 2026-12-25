import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

export const root = path.resolve(import.meta.dirname, "..");
export const componentsDir = path.join(root, "registry/components");
export const read = (file) => readFileSync(path.join(root, file), "utf8");
export const project = JSON.parse(read("project.json"));

export const componentNames = readdirSync(componentsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

/** Some components are built entirely from others and have nothing to style. */
export const hasStyles = (name) => existsSync(path.join(componentsDir, name, `${name}.module.css`));
export const readContract = (name) => JSON.parse(read(`registry/components/${name}/${name}.contract.json`));

const versions = JSON.parse(read("package.json")).devDependencies;
const peers = new Set(["react", "react-dom"]);
const target = (file) => `@components/${project.name}/${file}`;
const file = (name, type) => ({ path: `registry/components/${name}`, type, target: target(name) });

function item(name, address) {
  const contract = readContract(name);
  const source = read(`registry/components/${name}/${name}.tsx`);
  const dependencies = new Set();
  const registryDependencies = new Set([address("foundation")]);

  for (const [, specifier] of source.matchAll(/from "([^"]+)"/g)) {
    const sibling = specifier.match(/^\.\.\/([a-z0-9-]+)\/\1(?:\.module\.css)?$/);
    if (sibling) {
      registryDependencies.add(address(sibling[1]));
    } else if (!specifier.startsWith(".")) {
      const pkg = specifier.split("/").slice(0, specifier.startsWith("@") ? 2 : 1).join("/");
      if (peers.has(pkg)) continue;
      if (!versions[pkg]) throw new Error(`${name} imports ${pkg}, which is not in package.json devDependencies`);
      dependencies.add(`${pkg}@^${versions[pkg]}`);
    }
  }

  return {
    name,
    type: "registry:ui",
    title: contract.title,
    description: contract.job,
    dependencies: [...dependencies],
    registryDependencies: [...registryDependencies],
    files: [
      file(`${name}/${name}.tsx`, "registry:ui"),
      ...(hasStyles(name) ? [file(`${name}/${name}.module.css`, "registry:ui")] : []),
    ],
    meta: { contract },
  };
}

/** GitHub installs need full repo addresses. Hosted installs use the namespace. */
export function buildRegistry({ hosted }) {
  const address = (name) =>
    !hosted && project.repo ? `${project.repo}/${name}` : `@${project.name}/${name}`;

  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: project.name,
    homepage: project.homepage ?? (project.repo ? `https://github.com/${project.repo}` : "http://localhost"),
    items: [
      {
        name: "foundation",
        type: "registry:lib",
        title: "Foundation",
        description: "Colour, space, type and motion tokens. Import foundation.css once at the root of the app.",
        files: [file("foundation.css", "registry:lib"), file("motion-tokens.ts", "registry:lib")],
      },
      ...componentNames.map((name) => item(name, address)),
    ],
  };
}

export const serialise = (value) => `${JSON.stringify(value, null, 2)}\n`;
