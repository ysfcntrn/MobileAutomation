/**
 * Test Scenario 0: Check App State
 * Quick test to see what screen the app opens to
 */

import { test } from "../fixtures/testFixtures";
import { ProductsScreen } from "../pages";

test("Scenario 0: Check App State", async ({ driver }) => {
  const productsScreen = new ProductsScreen(driver);

  // Wait for app to fully load
  await driver.pause(5000);

  // Check if we're already on products page
  const isProductsLoaded = await productsScreen.isLoaded();
  console.log(`📱 Products page loaded: ${isProductsLoaded}`);

  // Get current activity
  const currentActivity = await driver.getCurrentActivity();
  console.log(`📱 Current activity: ${currentActivity}`);

  // Get page source to see what elements exist
  const pageSource = await driver.getPageSource();
  console.log(`📱 Page source length: ${pageSource.length} characters`);

  // Check if login elements exist
  const usernameExists = await driver.$("~test-Username").isExisting();
  console.log(`📱 Username field exists: ${usernameExists}`);
});
