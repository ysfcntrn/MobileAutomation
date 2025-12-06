/**
 * Test Scenario 3: Remove Product from Cart
 * Verifies that a user can remove items from their shopping cart
 *
 * Flow:
 * 1. Login with valid credentials
 * 2. Add a product to cart
 * 3. Open cart
 * 4. Remove the item
 * 5. Verify cart is empty
 */

import { test, expect } from "../fixtures/testFixtures";
import { LoginScreen, ProductsScreen, CartScreen } from "../pages";
import { TEST_DATA } from "../utils";

test("Scenario 3: Remove Product from Cart", async ({ driver }) => {
  const loginScreen = new LoginScreen(driver);
  const productsScreen = new ProductsScreen(driver);
  const cartScreen = new CartScreen(driver);

  // Wait for app to load past splash screen
  await driver.pause(5000); // Increased to 5 seconds

  // Optional login
  await loginScreen.login(TEST_DATA.valid.username, TEST_DATA.valid.password);
  await loginScreen.pause(1000);

  // Step 2: Add product to cart
  const productsLoaded = await productsScreen.isLoaded();
  expect(productsLoaded).toBe(true);

  await productsScreen.addProductToCart("Sauce Labs Backpack");
  await productsScreen.pause(1000);

  // Step 3: Open cart
  await productsScreen.openCart();
  await productsScreen.pause(1500);

  // Step 4: Verify cart is loaded and has items
  const isCartLoaded = await cartScreen.isLoaded();
  expect(isCartLoaded).toBe(true);

  const itemCountBefore = await cartScreen.getCartItemCount();
  expect(itemCountBefore).toBeGreaterThan(0);

  // Step 5: Remove item and verify cart is empty
  await cartScreen.removeProductFromCart("Sauce Labs Backpack");
  await cartScreen.pause(500);

  const isEmpty = await cartScreen.isEmpty();
  expect(isEmpty).toBe(true);
});
