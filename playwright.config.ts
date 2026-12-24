import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests/browser",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  timeout: 15_000,
  use: { baseURL: "http://localhost:4317" },
  projects: [
    { name: "chromium", use: devices["Desktop Chrome"] },
    { name: "webkit", use: devices["Desktop Safari"] },
  ],
  webServer: [
    {
      command: "npx vite build playground && npx vite preview playground --port 4317 --strictPort",
      url: "http://localhost:4317",
      reuseExistingServer: false,
    },
    {
      command: "npx vite build apps/club && npx vite preview apps/club --port 4319 --strictPort",
      url: "http://localhost:4319",
      reuseExistingServer: false,
    },
    {
      command: "npx vite build apps/roy && npx vite preview apps/roy --port 4320 --strictPort",
      url: "http://localhost:4320",
      reuseExistingServer: false,
    },
    {
      // Built ahead of time by docs:build, so both servers can start together.
      command: "node scripts/serve-docs.mjs 4318",
      url: "http://localhost:4318",
      reuseExistingServer: false,
    },
  ],
});
