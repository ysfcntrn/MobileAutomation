/**
 * Helper utilities for mobile testing
 * Provides common utility functions: delays, waits, retries
 */

/**
 * Simple delay helper
 */
export async function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Wait for a condition with timeout and retry logic
 */
export async function waitUntil(
  condition: () => Promise<boolean>,
  timeout: number = 10000,
  interval: number = 500
): Promise<void> {
  const startTime = Date.now();

  while (Date.now() - startTime < timeout) {
    try {
      if (await condition()) {
        return;
      }
    } catch (error) {
      // Condition check failed, will retry
    }
    await delay(interval);
  }

  throw new Error(`Condition not met within ${timeout}ms timeout`);
}
