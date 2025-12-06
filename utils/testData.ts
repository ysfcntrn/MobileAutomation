/**
 * Test Data and Constants
 * Centralized test user credentials and app-specific constants
 */

export interface TestUsers {
  valid: {
    username: string;
    password: string;
  };
  invalid: {
    username: string;
    password: string;
  };
}

export const TEST_DATA: TestUsers = {
  valid: {
    username: "standard_user",
    password: "secret_sauce",
  },
  invalid: {
    username: "invalid@example.com",
    password: "wrongpassword",
  },
};

// App-specific constants
export const APP_CONSTANTS = {
  SHORT_WAIT: 3000, // 3 seconds
  MEDIUM_WAIT: 5000, // 5 seconds
  LONG_WAIT: 10000, // 10 seconds
  ANIMATION_DELAY: 500, // For UI animations
};
