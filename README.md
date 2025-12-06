# 📱 Mobile Automation Framework

Complete TypeScript framework for automating native Android apps using Playwright Test + Appium + WebdriverIO with Page Object Model pattern.

## 🏗️ Architecture

```
mobile-automation/
├── config/              → Appium capabilities & server config
├── pages/               → Page Object Model classes
├── tests/               → Test specifications (4 scenarios)
├── fixtures/            → Shared test setup & driver management
├── utils/               → Device connector, helpers, test data
└── playwright.config.ts → Playwright configuration
```

## 🚀 Quick Start

### Prerequisites

```bash
# Install dependencies
npm install

# Start Appium server (in separate terminal)
appium

# Start Android Emulator (or connect device)
```

### Run Tests

```bash
# Run all tests
npx playwright test

# Run specific test
npx playwright test scenario1.login.spec.ts

# Run with UI mode
npx playwright test --ui

# View report
npx playwright show-report
```

## 📋 Components

### 1. **DeviceConnector** (`utils/DeviceConnector.ts`)

- Manages WebdriverIO/Appium connection
- Retry logic for flaky connections
- Proper session cleanup

```typescript
const connector = new DeviceConnector();
const driver = await connector.connect();
// ... test code
await connector.disconnect();
```

### 2. **Playwright Fixtures** (`fixtures/testFixtures.ts`)

- Integrates driver with Playwright's test lifecycle
- Automatic setup/teardown
- Available as `{ driver }` parameter in tests

```typescript
test("My Test", async ({ driver }) => {
  const loginScreen = new LoginScreen(driver);
  // test code
});
```

### 3. **Page Objects** (`pages/`)

- **BasePage**: Common WebdriverIO operations
- **LoginScreen**: Login interactions
- **ProductsScreen**: Product listing & cart
- **CartScreen**: Cart management

#### POM Pattern:

```typescript
export class LoginScreen extends BasePage {
  private usernameInput = "//android.widget.EditText[...]";

  async login(username: string, password: string): Promise<void> {
    await this.setValue(this.usernameInput, username);
    // ...
  }
}
```

### 4. **Configuration** (`config/androidCaps.ts`)

Appium capabilities with environment variable support:

```typescript
export const androidCaps = {
  platformName: "Android",
  "appium:automationName": "UIAutomator2",
  "appium:deviceName": "Android Emulator",
  "appium:appPackage": "com.saucelabs.mydemoapp.android",
  "appium:appActivity": ".MainActivity",
};
```

### 5. **Test Data & Utilities** (`utils/`)

- Test users and credentials
- Helper functions (delay, waitUntil)
- App constants and timeouts

## 📝 Test Scenarios

### Scenario 1: Login

- Launch app
- Enter valid credentials
- Verify products screen

### Scenario 2: Add to Cart

- Login
- Add product to cart
- Verify cart badge updates

### Scenario 3: Remove from Cart

- Add product to cart
- Remove from cart
- Verify cart is empty

### Scenario 4: Checkout

- Complete login & add to cart
- Open cart
- Proceed to checkout
- (TODO: Fill payment info & confirm)

## 🛠️ Key Features

✅ **TypeScript** - Full type safety  
✅ **Page Object Model** - Reusable, maintainable code  
✅ **Fixture-Based** - Automatic driver setup/teardown  
✅ **Retry Logic** - Handle flaky connections  
✅ **Environment Config** - Easy setup for different environments  
✅ **Well-Documented** - Extensive comments & guides

## 📖 Usage Example

```typescript
import { test, expect } from "../fixtures/testFixtures";
import { LoginScreen, ProductsScreen } from "../pages";
import { TEST_DATA } from "../utils";

test("Login and verify products", async ({ driver }) => {
  // Create page objects with driver
  const loginScreen = new LoginScreen(driver);
  const productsScreen = new ProductsScreen(driver);

  // Verify login screen
  expect(await loginScreen.isLoaded()).toBe(true);

  // Perform actions
  await loginScreen.login(TEST_DATA.valid.username, TEST_DATA.valid.password);
  await loginScreen.pause(2000);

  // Verify outcome
  expect(await productsScreen.isLoaded()).toBe(true);
});
```

## 🎓 Best Practices

- **One test = one scenario** - Clear, focused tests
- **Meaningful names** - `login()` not `doLogin()`
- **No assertions in POM** - Only in tests
- **Proper waits** - Use `waitForElement()`, `pause()`
- **Environment variables** - Config for different setups
- **Modular structure** - Easy to extend and maintain

## 🔧 Extending Framework

### Add New Page Object

```typescript
// pages/CheckoutScreen.ts
export class CheckoutScreen extends BasePage {
  private firstNameInput = "//android.widget.EditText[...]";

  async enterFirstName(name: string): Promise<void> {
    await this.setValue(this.firstNameInput, name);
  }
}

// pages/index.ts - add export
export { CheckoutScreen } from "./CheckoutScreen";

// tests/scenario4.checkout.spec.ts - use it
import { CheckoutScreen } from "../pages";
const checkoutScreen = new CheckoutScreen(driver);
```

## 📚 Documentation

See `FRAMEWORK_GUIDE.md` for comprehensive architecture documentation.

## 🐛 Troubleshooting

| Issue                 | Solution                                            |
| --------------------- | --------------------------------------------------- |
| Device not connected  | Ensure Appium server running, emulator/device ready |
| Element not found     | Check selector with Appium Inspector, add waits     |
| Test timeout          | Increase timeout in `playwright.config.ts`          |
| Element not displayed | Add `pause()` before interaction                    |

## 📧 Support

For issues or questions, refer to the code comments and `FRAMEWORK_GUIDE.md`.
