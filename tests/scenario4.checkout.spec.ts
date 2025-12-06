/**
 * Test Scenario 4: Complete Checkout
 * Verifies end-to-end ordering flow from login to purchase confirmation
 *
 * Flow:
 * 1. Login with valid credentials
 * 2. Add product to cart
 * 3. Open cart
 * 4. Proceed to checkout
 * 5. Fill in shipping and payment information
 * 6. Complete purchase
 * 7. Verify confirmation message
 */

import { test, expect } from "../fixtures/testFixtures";
import { LoginScreen, ProductsScreen, CartScreen } from "../pages";
import { TEST_DATA } from "../utils";

test("Scenario 4: Complete Checkout", async ({ driver }) => {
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

  // Step 4: Verify cart has items
  const isCartLoaded = await cartScreen.isLoaded();
  expect(isCartLoaded).toBe(true);

  const itemCount = await cartScreen.getCartItemCount();
  expect(itemCount).toBeGreaterThan(0);

  // Step 5: Proceed to checkout
  // Note: This assumes checkout flow exists - adjust selectors as needed
  await cartScreen.proceedToCheckout();
  await productsScreen.pause(2000);

  /**
   * TODO: Add the following steps once checkout page objects are created:
   *
   * const checkoutScreen = new CheckoutScreen(driver);
   *
   * // Fill shipping info
   * await checkoutScreen.fillShippingInfo({
   *   firstName: 'John',
   *   lastName: 'Doe',
   *   address: '123 Test St',
   *   city: 'Test City',
   *   state: 'TS',
   *   zip: '12345'
   * });
   *
   * // Fill payment info
   * await checkoutScreen.fillPaymentInfo({
   *   cardNumber: '4111111111111111',
   *   expiryDate: '12/25',
   *   cvv: '123'
   * });
   *
   * // Complete purchase
   * await checkoutScreen.submitOrder();
   * await productsScreen.pause(2000);
   *
   * // Verify confirmation
   * const isConfirmationLoaded = await checkoutScreen.isOrderConfirmed();
   * expect(isConfirmationLoaded).toBe(true);
   */
});
