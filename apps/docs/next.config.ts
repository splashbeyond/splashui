import path from "node:path";
import type { NextConfig } from "next";

const root = path.resolve(import.meta.dirname, "../..");

export default { output: "export", turbopack: { root }, outputFileTracingRoot: root } satisfies NextConfig;
