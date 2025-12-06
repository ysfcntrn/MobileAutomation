/**
 * Cart Screen Page Object
 * Handles all cart-related interactions
 */

import type { Browser } from "webdriverio";
import { BasePage } from "./BasePage";

export class CartScreen extends BasePage {
  // Locators - actual app selectors for SwagLabs
  private proceedCheckoutButton = "~test-CHECKOUT"; // accessibility id with ~ prefix
  private removeItemButton = '//android.widget.Button[@text="REMOVE"]'; // converted from UiSelector
  private cartItemsTitleList =
    '//android.view.ViewGroup[@content-desc="test-Description"]//android.widget.TextView[1]'; // xpath

  // Element getters
  private get cartItemTitleElements() {
    return this.driver.$$(this.cartItemsTitleList);
  }
  private get removeButtons() {
    return this.driver.$$(this.removeItemButton);
  }
  private get checkoutButtonElement() {
    return this.driver.$(this.proceedCheckoutButton);
  }

  constructor(driver: Browser) {
    super(driver);
  }

  /**
   * Verify cart screen is loaded
   */
  async isLoaded(): Promise<boolean> {
    const exists = await this.exists(this.cartItemsTitleList);
    if (!exists) return false;
    return await this.waitIfExists(this.cartItemsTitleList, 4000);
  }

  /**
   * Get all cart item titles/names
   */
  private async getCartItemTitles(): Promise<string[]> {
    try {
      const elements = await this.cartItemTitleElements;
      const titles: string[] = [];
      for (const el of elements) {
        titles.push(await el.getText());
      }
      return titles;
    } catch {
      return [];
    }
  }

  /**
   * Find cart item index by name
   */
  private async getCartItemIndexByTitle(itemName: string): Promise<number> {
    const titles = await this.getCartItemTitles();
    const index = titles.findIndex(
      (title) => title.toLowerCase() === itemName.toLowerCase()
    );
    if (index === -1) {
      throw new Error(`Item "${itemName}" not found in cart`);
    }
    return index;
  }

  /**
   * Get count of REMOVE buttons available
   */
  private async getRemoveButtonCount(): Promise<number> {
    const buttons = await this.removeButtons;
    return buttons.length;
  }

  /**
   * Number of items in cart
   */
  async getCartItemCount(): Promise<number> {
    try {
      const titles = await this.getCartItemTitles();
      return titles.length;
    } catch {
      return 0;
    }
  }

  /**
   * Remove first item from cart (legacy method)
   */
  async removeFirstItem(): Promise<void> {
    try {
      const buttons = await this.removeButtons;
      if (!buttons.length) throw new Error("No remove buttons present");
      await buttons[0].click();
    } catch (e) {
      throw new Error(
        `Failed to remove first item from cart: ${(e as Error).message}`
      );
    }
  }

  /**
   * Remove a product from cart by product name
   * Finds the item by title and clicks the corresponding Remove button
   */
  async removeProductFromCart(productName: string): Promise<void> {
    if (!(await this.isLoaded())) {
      throw new Error("Cart screen not loaded - cannot remove product");
    }
    try {
      const itemIndex = await this.getCartItemIndexByTitle(productName);
      const buttonCount = await this.getRemoveButtonCount();
      if (itemIndex >= buttonCount) {
        throw new Error(
          `Remove button missing for index ${itemIndex}. Buttons available: ${buttonCount}`
        );
      }
      const buttons = await this.removeButtons;
      await buttons[itemIndex].click();
      console.log(`✓ Removed "${productName}" from cart`);
    } catch (error) {
      throw new Error(
        `Failed to remove product from cart: ${(error as Error).message}`
      );
    }
  }

  /**
   * Proceed to checkout
   */
  async proceedToCheckout(): Promise<void> {
    if (!(await this.exists(this.proceedCheckoutButton))) {
      throw new Error("Checkout button not present on Cart screen");
    }
    await this.click(this.proceedCheckoutButton);
  }

  /**
   * Check if cart is empty
   */
  async isEmpty(): Promise<boolean> {
    const itemCount = await this.getCartItemCount();
    return itemCount === 0;
  }
}
