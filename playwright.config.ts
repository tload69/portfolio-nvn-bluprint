import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "test",
  timeout: 30000,
  use: {
    browserName: "chromium",
    headless: true,
    viewport: { width: 1280, height: 720 },
    actionTimeout: 0,
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices.chromium } },
    { name: "firefox", use: { ...devices.firefox } },
    { name: "webkit", use: { ...devices.webkit } },
  ],
});
