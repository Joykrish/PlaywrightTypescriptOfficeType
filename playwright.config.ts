import { defineConfig } from "@playwright/test";
import * as dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

export default defineConfig({
  testDir: "./tests",
  use: {
    headless: true,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    baseURL: process.env.BASE_URL,
  },

  timeout: 120 * 1000, // 2 minutes per test
  expect: {
    timeout: 15 * 1000, // 15s for expects
  },

  reporter: [["html"], ["list"]],
  projects: [
    {
      name: "setup",
      testMatch: /.*\.setup\.ts/,
      use: {
        storageState: undefined,
      },
    },
    {
      name: "e2e",
      dependencies: ["setup"],
      testMatch: /.*\.spec\.ts/,
      use: {
        storageState: "storageState.json",
      },
    },
  ],
});
