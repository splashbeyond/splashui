import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // The same import paths as a project that installed the components, read straight from their source.
  resolve: { alias: { "@/components/splashui": path.resolve(import.meta.dirname, "../../registry/components") } },
  server: { port: 4600, strictPort: true },
});
