/**
 * Home/Products Screen Page Object
 * Represents the main products screen after successful login
 */

import type { Browser } from "webdriverio";
import { BasePage } from "./BasePage";

export class ProductsScreen extends BasePage {
  // Locators - actual app selectors for SwagLabs
  private productTitles =
    '//android.widget.TextView[@content-desc="test-Item title"]'; // getProductTitles()
  private addToCartButtonXPath = '//android.widget.Button[@text="ADD TO CART"]'; // converted from UiSelector
  private cartButton = '//android.view.ViewGroup[@content-desc="test-Cart"]';
  private cartBadge =
    '//android.view.ViewGroup[@content-desc="test-Cart"]//android.widget.TextView'; // item count shown in cart icon

  // Element retrieval helpers (explicit async to simplify typing)
  private async getProductTitleElements(): Promise<any[]> {
    const found = await this.driver.$$(this.productTitles);
    return found as unknown as any[];
  }
  private async getAddToCartButtonElements(): Promise<any[]> {
    const found = await this.driver.$$(this.addToCartButtonXPath);
    return found as unknown as any[];
  }

  constructor(driver: Browser) {
    super(driver);
  }

  /**
   * Verify the products screen is loaded
   */
  async isLoaded(): Promise<boolean> {
    // Fast existence check, then short display wait
    const exists = await this.exists(this.productTitles);
    if (!exists) return false;
    return await this.waitIfExists(this.productTitles, 4000);
  }

  /**
   * Get all product titles on the screen
   */
  private async getProductTitles(): Promise<string[]> {
    try {
      const elements = await this.getProductTitleElements();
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
   * Find the index of a product by its title
   */
  private async getProductIndexByTitle(productName: string): Promise<number> {
    const titles = await this.getProductTitles();
    const index = titles.findIndex(
      (title) => title.toLowerCase() === productName.toLowerCase()
    );

    if (index === -1) {
      throw new Error(
        `Product "${productName}" not found in product list. Available products: ${titles.join(
          ", "
        )}`
      );
    }

    return index;
  }

  /**
   * Get count of "ADD TO CART" buttons available
   */
  private async getAddToCartButtonCount(): Promise<number> {
    const buttons = await this.getAddToCartButtonElements();
    return buttons.length || 0;
  }

  /**
   * Dynamically resolve Add To Cart buttons using multiple candidate XPaths
   */
  private async resolveAddToCartButtons(): Promise<any[]> {
    const candidates = [
      '//*[@text="ADD TO CART"]',
      '//*[@content-desc="test-ADD TO CART"]',
      '//*[@content-desc="ADD TO CART"]',
      '//*[contains(@text,"ADD TO CART")]',
      '//*[contains(@content-desc,"ADD TO CART")]',
      '//*[contains(@content-desc,"Add to cart")]',
    ];
    for (const xp of candidates) {
      const found = await this.driver.$$(xp);
      if (found.length) {
        console.log(
          `ℹ️ Using add-to-cart locator: ${xp} (found ${found.length})`
        );
        return found as unknown as any[];
      }
    }
    return [] as any; // no matches
  }

  /**
   * Add a product to cart by product name
   * Finds the product by title and clicks the corresponding Add to Cart button
   */
  async addProductToCart(productName: string): Promise<void> {
    // Ensure screen is loaded before acting
    if (!(await this.isLoaded())) {
      throw new Error("Products screen not loaded - cannot add product");
    }
    try {
      const productIndex = await this.getProductIndexByTitle(productName);
      // Primary locator first
      let buttons: any[] = await this.getAddToCartButtonElements();
      if (!buttons.length) {
        buttons = await this.resolveAddToCartButtons();
      }
      const buttonCount = buttons.length || 0;
      if (!buttonCount) {
        throw new Error("No Add To Cart buttons detected. Update locators.");
      }
      if (productIndex >= buttonCount) {
        throw new Error(
          `Add button missing for index ${productIndex}. Buttons available: ${buttonCount}`
        );
      }
      await buttons[productIndex].click();
      console.log(`✓ Added "${productName}" to cart`);
    } catch (error) {
      throw new Error(
        `Failed to add product to cart: ${(error as Error).message}`
      );
    }
  }

  /**
   * Tap the cart button to open cart
   */
  async openCart(): Promise<void> {
    if (!(await this.exists(this.cartButton))) {
      throw new Error("Cart button not present on Products screen");
    }
    await this.click(this.cartButton);
  }

  /**
   * Get current cart item count from badge
   */
  async getCartItemCount(): Promise<number> {
    try {
      if (!(await this.exists(this.cartBadge))) return 0;
      const text = await this.getText(this.cartBadge);
      const value = parseInt(text, 10);
      return Number.isNaN(value) ? 0 : value;
    } catch {
      return 0;
    }
  }
}
