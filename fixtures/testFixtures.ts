/**
 * Playwright Test Fixtures
 * Provides shared driver setup and teardown for all tests
 * Integrates DeviceConnector with Playwright's test lifecycle
 */

import { test as base } from "@playwright/test";
import type { Browser } from "webdriverio";
import { DeviceConnector } from "../utils/DeviceConnector";

/**
 * Extend Playwright's test object with a custom 'driver' fixture
 * This makes the Appium driver available to all tests via destructuring
 */
type TestFixtures = {
  driver: Browser;
};

export const test = base.extend<TestFixtures>({
  /**
   * Driver fixture: Creates and provides Appium driver to tests
   * Automatically handles connection and cleanup
   */
  driver: async ({}, use) => {
    // Setup: Connect to device before test
    const connector = new DeviceConnector({
      maxRetries: 3,
      retryDelay: 2000,
    });

    let driver: Browser;
    try {
      driver = await connector.connect();
      console.log(`\n📱 Test started with driver session`);
    } catch (error) {
      throw new Error(
        `Failed to initialize device driver: ${(error as Error).message}`
      );
    }

    // Provide driver to test
    await use(driver);

    // Teardown: Disconnect after test
    await connector.disconnect();
    console.log(`✓ Driver session cleaned up\n`);
  },
});

export { expect } from "@playwright/test";
