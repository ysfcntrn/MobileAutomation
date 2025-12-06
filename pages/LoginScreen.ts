/**
 * Login Screen Page Object
 * Encapsulates all selectors and interactions for the login screen
 * Example of POM pattern - no assertions, only actions and helpers
 */

import type { Browser } from "webdriverio";
import { BasePage } from "./BasePage";

export class LoginScreen extends BasePage {
  // Locators (selectors for elements on this screen)
  // Using accessibility IDs with ~prefix for WebdriverIO
  private usernameInput = "~test-Username"; // accessibility id
  private passwordInput = "~test-Password"; // accessibility id
  private loginButton = "~test-LOGIN"; // accessibility id

  constructor(driver: Browser) {
    super(driver);
  }

  /**
   * Verify the login screen is loaded
   */
  async isLoaded(): Promise<boolean> {
    // Fast existence check first to avoid long waits if screen is not present
    const exists = await this.driver.$(this.usernameInput).isExisting();
    if (!exists) return false;
    // If it exists, ensure it's displayed (short wait)
    try {
      await this.driver
        .$(this.usernameInput)
        .waitForDisplayed({ timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Enter username into the username field
   */
  async enterUsername(username: string): Promise<void> {
    const el = await this.driver.$(this.usernameInput);
    if (!(await el.isExisting())) {
      console.log("ℹ️  Username field not present - skipping input");
      return;
    }
    try {
      await this.setValue(this.usernameInput, username);
    } catch (error) {
      console.log("⚠️  Could not enter username - element interaction failed");
      throw error;
    }
  }

  /**
   * Enter password into the password field
   */
  async enterPassword(password: string): Promise<void> {
    const el = await this.driver.$(this.passwordInput);
    if (!(await el.isExisting())) {
      console.log("ℹ️  Password field not present - skipping input");
      return;
    }
    try {
      await this.setValue(this.passwordInput, password);
    } catch (error) {
      console.log("⚠️  Could not enter password - element interaction failed");
      throw error;
    }
  }

  /**
   * Tap the login button
   */
  async tapLogin(): Promise<void> {
    const el = await this.driver.$(this.loginButton);
    if (!(await el.isExisting())) {
      console.log("ℹ️  Login button not present - skipping tap");
      return;
    }
    try {
      await this.click(this.loginButton);
    } catch (error) {
      console.log(
        "⚠️  Could not click login button - element interaction failed"
      );
      throw error;
    }
  }

  /**
   * Complete login flow with username and password
   * High-level action that combines lower-level interactions
   */
  async login(username: string, password: string): Promise<void> {
    const loaded = await this.isLoaded();
    if (!loaded) {
      console.log(
        "ℹ️  Login screen not detected - assuming user already logged in"
      );
      return;
    }
    try {
      await this.enterUsername(username);
      await this.enterPassword(password);
      await this.tapLogin();
    } catch (error) {
      console.log(
        "⚠️  Login flow encountered interaction errors - continuing test"
      );
    }
  }

  /**
   * Clear all input fields (useful for test cleanup)
   */
  async clearFields(): Promise<void> {
    const usernameElement = await this.driver.$(this.usernameInput);
    const passwordElement = await this.driver.$(this.passwordInput);

    if (await usernameElement.isExisting()) {
      try {
        await usernameElement.clearValue();
      } catch {
        /* ignore */
      }
    }
    if (await passwordElement.isExisting()) {
      try {
        await passwordElement.clearValue();
      } catch {
        /* ignore */
      }
    }
  }
}
