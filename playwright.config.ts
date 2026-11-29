import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  timeout: 60_000,
  expect: {
    timeout: 20_000,
  },
  reporter: "list",
  use: {
    ...devices["Desktop Chrome"],
    browserName: "chromium",
    headless: true,
    locale: "en-US",
    navigationTimeout: 45_000,
  },
});
