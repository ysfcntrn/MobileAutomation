# Quick Reference Guide

## Test Execution

```bash
# Start Appium (separate terminal)
npx appium

# Run all tests
npm run test

# Run specific test
npm run test:scenario1

# Watch mode
npm run test:ui

# Debug mode
npm run test:debug

# View report
npm run test:report
```

## Writing a New Test

```typescript
import { test, expect } from "../fixtures/testFixtures";
import { LoginScreen, ProductsScreen } from "../pages";
import { TEST_DATA } from "../utils";

test("My test scenario", async ({ driver }) => {
  // Create page objects
  const loginScreen = new LoginScreen(driver);
  const productsScreen = new ProductsScreen(driver);

  // Test code
  await loginScreen.login(TEST_DATA.valid.username, TEST_DATA.valid.password);
  await loginScreen.pause(2000);

  // Assertions
  expect(await productsScreen.isLoaded()).toBe(true);
});
```

## Writing a New Page Object

```typescript
import type { Browser } from "webdriverio";
import { BasePage } from "./BasePage";

export class MyScreen extends BasePage {
  // Locators
  private myElement = '//android.widget.TextView[@text="My Element"]';

  constructor(driver: Browser) {
    super(driver);
  }

  // Actions
  async tapMyElement(): Promise<void> {
    await this.click(this.myElement);
  }

  // Checks
  async isLoaded(): Promise<boolean> {
    try {
      await this.waitForElement(this.myElement);
      return true;
    } catch {
      return false;
    }
  }

  // High-level flows
  async myFlow(data: string): Promise<void> {
    await this.tapMyElement();
    await this.pause(500);
  }
}
```

## BasePage Methods

```typescript
// Element selection
$(selector: string)
$$(selector: string)

// Interactions
click(selector: string)
setValue(selector: string, value: string)
getText(selector: string)
scrollToElement(selector: string)

// Waits & checks
waitForElement(selector: string, timeout?: number)
isDisplayed(selector: string)
pause(ms?: number) // Default 500ms

// Driver access
this.driver  // Access raw WebdriverIO driver
```

## Common WebdriverIO Methods

```typescript
// Element methods
element.click();
element.setValue(text);
element.getText();
element.waitForDisplayed({ timeout: 10000 });
element.isDisplayed();
element.getAttribute(name);

// Driver methods
driver.$(selector);
driver.$$(selector);
driver.pause(ms);
driver.back(); // Android back button
driver.getCurrentActivity(); // Android specific
driver.getCurrentPackage(); // Android specific
driver.deleteSession(); // End session
```

## Environment Variables

```bash
# Device configuration
PLATFORM_NAME=Android
AUTOMATION_NAME=UIAutomator2
DEVICE_NAME=Android Emulator
APP_PACKAGE=com.saucelabs.mydemoapp.android
APP_ACTIVITY=.MainActivity

# Server configuration
APPIUM_PROTOCOL=http
APPIUM_HOST=localhost
APPIUM_PORT=4723
APPIUM_PATH=/
```

## File Locations

| What          | Where       |
| ------------- | ----------- |
| Page objects  | `pages/`    |
| Tests         | `tests/`    |
| Utilities     | `utils/`    |
| Configuration | `config/`   |
| Fixtures      | `fixtures/` |

## Test Data

```typescript
import { TEST_DATA, APP_CONSTANTS } from "../utils";

// Use predefined users
await loginScreen.login(TEST_DATA.valid.username, TEST_DATA.valid.password);

// Use constants
await pause(APP_CONSTANTS.MEDIUM_WAIT); // 5000ms
```

## Assertion Examples

```typescript
expect(await screen.isLoaded()).toBe(true);
expect(await screen.getText(selector)).toBe("Expected Text");
expect(cartCount).toBeGreaterThan(0);
expect(isEmpty).toBe(true);
```

## Debugging

```bash
# Run with debugger
npm run test:debug

# Run with UI mode (can inspect, pause, step through)
npm run test:ui

# Run specific test
npx playwright test -g "test name"

# Run test file
npx playwright test tests/scenario1.login.spec.ts
```

## Common Locator Strategies (WebdriverIO)

```typescript
// By Android resource ID
"android:id/resource_id";
'//android.widget.Button[@resource-id="com.app:id/button"]';

// By content-desc (accessibility label)
'//android.view.ViewGroup[@content-desc="test-LOGIN"]';

// By text
'//android.widget.TextView[@text="Login"]';

// By class and index
"//android.widget.EditText[1]"; // First EditText

// XPath combinations
'//android.widget.Button[@text="Login" and @enabled="true"]';
```

## Appium Inspector

Find selectors for your app:

```bash
# Start inspector
npx appium-inspector

# Connect to:
# - Remote host: localhost
# - Port: 4723
# - Path: /
# - Capabilities: Use values from androidCaps.ts
```

## Troubleshooting Checklist

- [ ] Appium server running on port 4723?
- [ ] Android emulator/device connected?
- [ ] App installed on device?
- [ ] Dependencies installed (`npm install`)?
- [ ] Environment variables set correctly?
- [ ] Selectors correct (check with Appium Inspector)?
- [ ] Waits in place for slow operations?
- [ ] No typos in page object method names?

## Common Errors

| Error                | Fix                                |
| -------------------- | ---------------------------------- |
| "Cannot find module" | Run `npm install`                  |
| "Device not found"   | Start emulator/connect device      |
| "Element not found"  | Check selector in Appium Inspector |
| "Timeout"            | Add `pause()` before action        |
| "Connection refused" | Start Appium server                |
| "App not launching"  | Check APP_PACKAGE and APP_ACTIVITY |

## Performance Tips

- Use single worker (`workers: 1` in config)
- Disable retries for mobile (state matters)
- Use short waits where possible
- Avoid unnecessary pauses
- Reuse driver instance across tests

## Structure Quick Links

- **README.md** - Start here
- **SETUP.md** - Installation and configuration
- **FRAMEWORK_GUIDE.md** - Architecture and patterns
- **STRUCTURE.md** - File organization
- **PACKAGE_SCRIPTS.md** - npm scripts reference
- **config/androidCaps.ts** - Device configuration
- **utils/DeviceConnector.ts** - Driver lifecycle
- **fixtures/testFixtures.ts** - Test setup
- **pages/BasePage.ts** - Common methods
- **tests/scenario1.login.spec.ts** - Example test

## Key Concepts

**DeviceConnector**: Manages connection to Appium/device  
**Fixtures**: Provides driver to tests automatically  
**Page Objects**: Encapsulate UI interactions  
**BasePage**: Shared methods for all screens  
**Tests**: Business logic and assertions only

## Test Structure Pattern

```typescript
test("Scenario: Do something", async ({ driver }) => {
  // 1. Create page objects
  const screen1 = new Screen1(driver);
  const screen2 = new Screen2(driver);

  // 2. Initial state verification
  expect(await screen1.isLoaded()).toBe(true);

  // 3. Perform actions
  await screen1.action1();
  await screen1.pause(500);

  // 4. Verify outcomes
  expect(await screen2.isLoaded()).toBe(true);
  expect(await screen2.isElementVisible()).toBe(true);
});
```

## Useful Commands

```bash
# List available emulators
emulator -list-avds

# Start emulator
emulator -avd emulator_name

# List connected devices
adb devices

# View app logs
adb logcat

# Clear app data
adb shell pm clear package_name

# Install app
adb install path/to/app.apk

# Uninstall app
adb uninstall package_name
```

---

For more details, see the comprehensive guides in the project root.
