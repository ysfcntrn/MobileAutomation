/**
 * Test Scenario 2: Add Product to Cart
 * Verifies that a user can add an item to their shopping cart
 *
 * Flow:
 * 1. Login with valid credentials
 * 2. Navigate to products
 * 3. Select a product
 * 4. Add product to cart
 * 5. Verify cart badge shows updated count
 */

import { test, expect } from "../fixtures/testFixtures";
import { LoginScreen, ProductsScreen } from "../pages";
import { TEST_DATA } from "../utils";

test("Scenario 2: Add Product to Cart", async ({ driver }) => {
  const loginScreen = new LoginScreen(driver);
  const productsScreen = new ProductsScreen(driver);

  // Wait for app to load past splash screen
  await driver.pause(5000); // Increased to 5 seconds

  // Optional login (skips automatically if screen absent)
  await loginScreen.login(TEST_DATA.valid.username, TEST_DATA.valid.password);
  await loginScreen.pause(1000);

  // Step 2 & 3: Verify on products screen
  const productsLoaded = await productsScreen.isLoaded();
  expect(productsLoaded).toBe(true);

  // Step 4: Add product to cart by name
  const initialCartCount = await productsScreen.getCartItemCount();
  await productsScreen.addProductToCart("Sauce Labs Backpack");

  // Step 5: Verify cart badge increased
  await productsScreen.pause(500);
  const updatedCartCount = await productsScreen.getCartItemCount();
  expect(updatedCartCount).toBeGreaterThan(initialCartCount);
});
