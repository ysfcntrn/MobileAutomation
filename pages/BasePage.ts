/**
 * Base Page Object Class
 * Provides common methods and utilities for all page objects
 * Handles WebdriverIO driver interactions and waits
 */

import type { Browser } from "webdriverio";
import { APP_CONSTANTS } from "../utils";

export abstract class BasePage {
  constructor(protected driver: Browser) {}

  /**
   * Find element by various locator strategies
   */
  protected $(selector: string) {
    return this.driver.$(selector);
  }

  /**
   * Find multiple elements
   */
  protected $$(selector: string) {
    return this.driver.$$(selector);
  }

  /**
   * Wait for element to be displayed with timeout
   */
  protected async waitForElement(
    selector: string,
    timeout: number = APP_CONSTANTS.MEDIUM_WAIT
  ): Promise<void> {
    const element = this.$(selector);
    await element.waitForDisplayed({ timeout });
  }

  /**
   * Check quickly if element exists in DOM (no display requirement)
   */
  protected async exists(selector: string): Promise<boolean> {
    try {
      return await this.$(selector).isExisting();
    } catch {
      return false;
    }
  }

  /**
   * Wait for element only if it exists first (avoids long implicit waits)
   */
  protected async waitIfExists(
    selector: string,
    timeout: number = APP_CONSTANTS.SHORT_WAIT
  ): Promise<boolean> {
    if (!(await this.exists(selector))) return false;
    try {
      await this.$(selector).waitForDisplayed({ timeout });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Click an element
   */
  protected async click(selector: string): Promise<void> {
    const element = this.$(selector);
    await this.waitForElement(selector);
    await element.click();
  }

  /**
   * Set text value to an input field
   */
  protected async setValue(selector: string, value: string): Promise<void> {
    const element = this.$(selector);
    await this.waitForElement(selector);
    await element.click(); // Click to focus the field first
    await element.clearValue(); // Clear existing value
    await element.setValue(value); // Type the new value
  }

  /**
   * Get text from an element
   */
  protected async getText(selector: string): Promise<string> {
    const element = this.$(selector);
    await this.waitForElement(selector);
    return await element.getText();
  }

  /**
   * Scroll to an element
   */
  protected async scrollToElement(selector: string): Promise<void> {
    const element = this.$(selector);
    await element.scrollIntoView();
  }

  /**
   * Check if element is displayed
   */
  protected async isDisplayed(selector: string): Promise<boolean> {
    try {
      const element = this.$(selector);
      return await element.isDisplayed();
    } catch {
      return false;
    }
  }

  /**
   * Pause execution (useful for animations/delays)
   */
  async pause(ms: number = 500): Promise<void> {
    await this.driver.pause(ms);
  }
}
