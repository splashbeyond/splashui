import { execFileSync } from "node:child_process";
import { rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { buildRegistry, root, serialise } from "./registry.mjs";

const hosted = path.join(root, "registry.hosted.json");

writeFileSync(path.join(root, "registry.json"), serialise(buildRegistry({ hosted: false })));
writeFileSync(hosted, serialise(buildRegistry({ hosted: true })));
try {
  rmSync(path.join(root, "public/r"), { recursive: true, force: true });
  execFileSync("npx", ["shadcn", "build", hosted, "--output", "public/r"], { cwd: root, stdio: "inherit" });
} finally {
  rmSync(hosted, { force: true });
}
