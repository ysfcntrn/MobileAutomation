/**
 * DeviceConnector - Manages Appium driver lifecycle
 * Handles connection, disconnection, and retries for mobile device automation
 * Single responsibility: initialize and manage WebdriverIO/Appium connection
 */

import { remote } from "webdriverio";
import type { Browser } from "webdriverio";
import { androidCaps, appiumServerConfig } from "../config/androidCaps";

interface ConnectorOptions {
  maxRetries?: number;
  retryDelay?: number;
}

export class DeviceConnector {
  private driver: Browser | null = null;
  private maxRetries: number;
  private retryDelay: number;

  constructor(options: ConnectorOptions = {}) {
    this.maxRetries = options.maxRetries ?? 3;
    this.retryDelay = options.retryDelay ?? 2000;
  }

  /**
   * Establish connection to the mobile device via Appium
   * Implements retry logic for flaky connections
   */
  async connect(): Promise<Browser> {
    if (this.driver) {
      console.log("✓ Device already connected, reusing existing session");
      return this.driver;
    }

    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        console.log(
          `[Attempt ${attempt}/${this.maxRetries}] Connecting to device...`
        );

        this.driver = await remote({
          ...appiumServerConfig,
          capabilities: androidCaps,
        });

        console.log("✓ Device connected successfully");
        console.log(
          `  Current Activity: ${await this.driver.getCurrentActivity()}`
        );
        console.log(
          `  Current Package: ${await this.driver.getCurrentPackage()}`
        );

        return this.driver;
      } catch (error) {
        lastError = error as Error;
        console.error(
          `✗ Connection attempt ${attempt} failed:`,
          lastError.message
        );

        if (attempt < this.maxRetries) {
          console.log(`  Retrying in ${this.retryDelay}ms...`);
          await this.sleep(this.retryDelay);
        }
      }
    }

    throw new Error(
      `Failed to connect to device after ${this.maxRetries} attempts. Last error: ${lastError?.message}`
    );
  }

  /**
   * Get the current driver instance
   * Should only be called after connect() succeeds
   */
  getDriver(): Browser {
    if (!this.driver) {
      throw new Error(
        "Device not connected. Call connect() first before accessing the driver."
      );
    }
    return this.driver;
  }

  /**
   * Terminate the Appium session and cleanup
   */
  async disconnect(): Promise<void> {
    if (!this.driver) {
      console.log("No active session to disconnect");
      return;
    }

    try {
      console.log("Disconnecting from device...");
      await this.driver.deleteSession();
      this.driver = null;
      console.log("✓ Device session terminated");
    } catch (error) {
      console.error("Error during disconnect:", (error as Error).message);
      this.driver = null;
    }
  }

  /**
   * Check if driver is currently connected
   */
  isConnected(): boolean {
    return this.driver !== null;
  }

  /**
   * Helper method for delays during retries
   */
  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

// Export singleton instance for shared use across tests
export const deviceConnector = new DeviceConnector();
