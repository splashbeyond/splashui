import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // Serves the built registry at /r, so other local projects can install from it.
  publicDir: "../public",
  server: { port: 4400, strictPort: true },
});
