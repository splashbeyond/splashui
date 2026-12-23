// Writes everything the docs site reads from the registry: examples, install files and the plain text versions.
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { componentNames, project, read, readContract, root } from "./registry.mjs";

const docs = path.join(root, "apps/docs");
const generated = path.join(docs, "generated");
const files = path.join(docs, "public");
for (const dir of [generated, files]) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
}
mkdirSync(path.join(files, "components"));
cpSync(path.join(root, "public/r"), path.join(files, "r"), { recursive: true });

const contracts = componentNames.map(readContract);
writeFileSync(path.join(generated, "contracts.json"), JSON.stringify(contracts));

for (const name of componentNames) {
  writeFileSync(
    path.join(generated, `${name}.tsx`),
    `"use client";

import * as examples from "../../../registry/components/${name}/${name}.examples";

export default function Example({ id }: { id: string }) {
  const Chosen = examples[id as keyof typeof examples];
  return <Chosen />;
}
`,
  );
}

const install = (name) => `npx shadcn@latest add @${project.name}/${name}`;
const markdown = (contract) => `# ${contract.title}

${contract.job}

Install: \`${install(contract.name)}\`

## Use something else for

${contract.notFor.map(({ case: when, use }) => `- ${when}: \`${use}\``).join("\n")}

## What it means

- Accent: ${contract.accent}
- Motion: ${contract.motion ? contract.motion.explains : "Nothing moves."}
${contract.motion ? `- Reduced motion: ${contract.motion.reduced}\n` : ""}
## Keyboard

${Object.entries(contract.keyboard).map(([key, action]) => `- ${key}: ${action}`).join("\n") || "Not interactive."}

## Examples

\`\`\`tsx
${read(`registry/components/${contract.name}/${contract.name}.examples.tsx`).trim()}
\`\`\`

## Source

\`\`\`tsx
${read(`registry/components/${contract.name}/${contract.name}.tsx`).trim()}
\`\`\`
`;

for (const contract of contracts) {
  writeFileSync(path.join(files, "components", `${contract.name}.md`), markdown(contract));
}

const rules = read("docs/rules.md");
writeFileSync(path.join(files, "rules.md"), rules);
const site = project.homepage ?? "";
writeFileSync(
  path.join(files, "llms.txt"),
  `# ${project.title}

> React components that each do one job. You install the source with the shadcn CLI, so it is yours to edit.

Add this to components.json, then install by name:

"registries": { "@${project.name}": "${site}/r/{name}.json" }

Import \`@/components/${project.name}/foundation.css\` once at the root of the app.

- [Design rules](${site}/rules.md): read these before building a screen

## Components

${contracts.map(({ name, title, job }) => `- [${title}](${site}/components/${name}.md): ${job}`).join("\n")}
`,
);
writeFileSync(path.join(files, "llms-full.txt"), [rules, ...contracts.map(markdown)].join("\n\n"));
