import type { PlaywrightTestConfig } from "@playwright/test";

const config: PlaywrightTestConfig = {
  testDir: "./tests",
  webServer: {
    command: "npm run dev",
    port: 5173,
    timeout: 120000,
  },
  use: {
    trace: "on-first-retry",
    headless: !!process.env.CI,
    viewport: { width: 1280, height: 800 },
  },
  reporter: [["html", { output: "test-results" }]],
};

export default config;