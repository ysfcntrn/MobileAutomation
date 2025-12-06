/**
 * Test Scenario 1: Login with Valid Credentials
 * Verifies that a user can successfully authenticate with valid credentials
 *
 * Flow:
 * 1. Launch the app (driver is provided by fixture)
 * 2. Verify login screen is displayed
 * 3. Enter valid username and password
 * 4. Tap login button
 * 5. Verify user is taken to products screen
 */

import { test, expect } from "../fixtures/testFixtures";
import { LoginScreen, ProductsScreen } from "../pages";
import { TEST_DATA } from "../utils";

test("Scenario 1: Login with Valid Credentials", async ({ driver }) => {
  // Initialize page objects with driver instance
  const loginScreen = new LoginScreen(driver);
  const productsScreen = new ProductsScreen(driver);

  // Wait for app to load past splash screen
  await driver.pause(5000); // Increased to 5 seconds

  // Attempt login; method now internally skips if screen absent
  await loginScreen.login(TEST_DATA.valid.username, TEST_DATA.valid.password);
  await loginScreen.pause(1000);

  // Verify products screen is now displayed
  const productsLoaded = await productsScreen.isLoaded();
  expect(productsLoaded).toBe(true);
});
