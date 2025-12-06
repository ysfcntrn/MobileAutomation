import { defineConfig } from "@playwright/test";

/**
 * Playwright Configuration for Mobile Automation
 *
 * Configures Playwright Test as the runner for mobile automation tests.
 * Note: Playwright Test framework only manages test lifecycle.
 * All device interactions happen through Appium/WebdriverIO driver.
 */

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",

  /**
   * Test timeout: 60 seconds (mobile operations can be slower than web)
   * Each test gets 60 seconds to complete
   */
  timeout: 60000,

  /**
   * Global timeout: 120 seconds
   * Overall timeout for all operations in a test
   */
  globalTimeout: 120000,

  /**
   * Disable parallel test execution
   * Mobile devices typically cannot handle parallel requests from same test runner
   * Use workers: 1 to ensure tests run sequentially
   */
  workers: 1,

  /**
   * Retries disabled for mobile tests
   * Device state is important; retrying can cause inconsistent results
   * Better to investigate and fix flaky tests
   */
  retries: 0,

  /**
   * Reporter configuration
   * Generates HTML report, JSON for CI/CD integration, and console output
   */
  reporter: [
    ["html", { outputFolder: "playwright-report" }],
    ["json", { outputFile: "test-results.json" }],
    ["list"],
  ],

  /**
   * Expect timeout for assertions
   * How long to wait for assertions to pass (e.g., expect(x).toBe(y))
   */
  expect: {
    timeout: 10000,
  },

  /**
   * Note: No "projects" or "use" settings for mobile tests
   * Device connection happens in fixtures via DeviceConnector class
   */
});
