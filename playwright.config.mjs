// The demo's own tests. This project's ports are 9550 to 9574 and every server names one: 9551, or DOTASTRA_TEST_PORT for a worktree.
import process from "node:process";
import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.DOTASTRA_TEST_PORT ?? 9551);
if (!Number.isInteger(port) || port < 9550 || port > 9574) throw new Error("DOTASTRA_TEST_PORT is a port from 9550 to 9574.");

export default defineConfig({
  testDir: "e2e",
  testMatch: "*.demo.mjs",
  fullyParallel: true,
  workers: 2,
  forbidOnly: true,
  reporter: "list",
  use: { baseURL: `http://127.0.0.1:${port}` },
  webServer: { command: `node scripts/serve.mjs ${port}`, url: `http://127.0.0.1:${port}/`, reuseExistingServer: false, timeout: 30000 },
  projects: [
    { name: "chromium-desk", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "chromium-phone", use: { ...devices["Desktop Chrome"], viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
  ],
});
