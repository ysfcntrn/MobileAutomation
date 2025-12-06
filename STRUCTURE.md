# Framework Structure Summary

## Complete File Architecture

```
mobile-automation/
├── config/
│   └── androidCaps.ts          # Appium capabilities & server configuration
│
├── pages/
│   ├── BasePage.ts             # Base class with common WebdriverIO methods
│   ├── LoginScreen.ts          # Login screen page object
│   ├── ProductsScreen.ts       # Products/home screen page object
│   ├── CartScreen.ts           # Shopping cart screen page object
│   └── index.ts                # Export all page objects
│
├── fixtures/
│   └── testFixtures.ts         # Playwright fixtures with driver setup/teardown
│
├── tests/
│   ├── scenario1.login.spec.ts           # Test: Login with valid credentials
│   ├── scenario2.addToCart.spec.ts       # Test: Add product to cart
│   ├── scenario3.removeFromCart.spec.ts  # Test: Remove product from cart
│   └── scenario4.checkout.spec.ts        # Test: Complete checkout flow
│
├── utils/
│   ├── DeviceConnector.ts      # Manages Appium connection with retry logic
│   ├── testData.ts             # Test users, credentials, constants
│   ├── helpers.ts              # Utility functions (delay, waitUntil)
│   └── index.ts                # Export all utilities
│
├── playwright.config.ts        # Playwright test configuration
├── tsconfig.json               # TypeScript configuration
├── package.json                # Project dependencies & scripts
├── .env.example                # Environment variables template
│
├── README.md                   # Quick start guide
├── SETUP.md                    # Detailed setup instructions
├── FRAMEWORK_GUIDE.md          # Comprehensive architecture documentation
├── PACKAGE_SCRIPTS.md          # npm scripts reference
│
└── playwright-report/          # Generated test reports (created after tests run)
```

## Key Files Explained

### Core Configuration

**config/androidCaps.ts**

- Defines Appium capabilities for Android device
- Reads from environment variables with defaults
- Server hostname, port, path settings

### Device Management

**utils/DeviceConnector.ts**

- Manages WebdriverIO connection to Appium
- Implements retry logic for flaky connections
- Handles proper cleanup and session termination
- Single responsibility: connection lifecycle

### Test Setup

**fixtures/testFixtures.ts**

- Extends Playwright's test object with `driver` fixture
- Automatic setup before each test
- Automatic cleanup after each test
- Makes driver available to all tests via `{ driver }` parameter

### Page Objects

**pages/BasePage.ts**

- Abstract base class for all page objects
- Common WebdriverIO operations: click, setValue, getText, etc.
- Wait strategies: waitForElement, isDisplayed, etc.
- Helper methods: pause, scrollToElement, etc.

**pages/LoginScreen.ts**

- Encapsulates login form selectors and interactions
- Methods: login(), enterUsername(), enterPassword(), tapLogin()
- Example of POM pattern: selectors stored as private properties

**pages/ProductsScreen.ts**

- Encapsulates products listing screen
- Methods: addFirstProductToCart(), openCart(), getCartItemCount()
- Shows how to interact with dynamic elements

**pages/CartScreen.ts**

- Encapsulates shopping cart operations
- Methods: removeFirstItem(), proceedToCheckout(), isEmpty()
- Shows cart-specific interactions

### Tests

**tests/scenario1.login.spec.ts**

- Login with valid credentials
- Verifies navigation to products screen
- Pattern for simple single-action tests

**tests/scenario2.addToCart.spec.ts**

- Login + Add product to cart
- Verifies cart badge updates
- Pattern for multi-step user flows

**tests/scenario3.removeFromCart.spec.ts**

- Login + Add + Remove from cart
- Verifies cart becomes empty
- Pattern for longer test sequences

**tests/scenario4.checkout.spec.ts**

- Complete checkout flow (partial implementation)
- Shows TODO pattern for features to be added
- Pattern for complex multi-screen tests

### Utilities

**utils/DeviceConnector.ts**

- Connection management with retries
- Singleton pattern for reuse
- Error handling and logging

**utils/testData.ts**

- Test users with valid/invalid credentials
- APP_CONSTANTS: timeouts and values
- Centralized test configuration

**utils/helpers.ts**

- delay(): Simple sleep utility
- waitUntil(): Poll condition with timeout
- Useful for custom waiting logic

## Communication Flow

```
Test File
    ↓
Imports { driver } from fixtures
    ↓
fixtures/testFixtures.ts
    ↓
Calls DeviceConnector.connect()
    ↓
utils/DeviceConnector.ts
    ↓
WebdriverIO.remote(appiumConfig)
    ↓
Appium Server
    ↓
Android Device/Emulator
    ↓
App Launches
    ↓
Driver instance returned to test
    ↓
Test creates page objects: new LoginScreen(driver)
    ↓
Page object calls WebdriverIO methods on driver
    ↓
Elements clicked, text entered, verified
    ↓
Test completes
    ↓
Fixture calls DeviceConnector.disconnect()
    ↓
Appium session terminated
```

## Best Practices in This Framework

### ✅ What's Done Right

1. **Separation of Concerns**

   - Page objects handle UI interactions
   - Tests contain test logic and assertions
   - Utils handle cross-cutting concerns

2. **TypeScript Typing**

   - Full type safety with `strict: true`
   - Proper interfaces and types
   - No `any` types unless necessary

3. **Fixture-Based Design**

   - Automatic driver lifecycle management
   - No manual setup/teardown in tests
   - Clean test code

4. **Configuration Management**

   - Environment variables for flexibility
   - Sensible defaults
   - Easy to swap environments

5. **Error Handling**

   - Retry logic in DeviceConnector
   - Proper error messages
   - Graceful cleanup on failures

6. **Documentation**
   - Comprehensive code comments
   - Architecture documentation
   - Setup guides
   - Usage examples

### ✓ Things You Can Extend

1. **Add New Page Objects**

   - Create new class extending BasePage
   - Define selectors and interactions
   - Export in pages/index.ts
   - Use in tests

2. **Add More Tests**

   - Create new \*.spec.ts files in tests/
   - Follow existing patterns
   - Reuse page objects
   - Keep tests focused

3. **Enhance BasePage**

   - Add more common methods as needed
   - Document new methods
   - Keep focused on WebdriverIO operations

4. **Add Custom Fixtures**
   - Extend test fixtures if needed
   - Add project-specific helpers
   - Keep fixtures focused on setup/teardown

## Running Tests

```bash
# Prerequisites
# 1. npm install
# 2. Appium server running
# 3. Android device/emulator ready

# Run all tests
npm run test

# Run with UI
npm run test:ui

# Run specific test
npm run test:scenario1

# Debug mode
npm run test:debug

# View report
npm run test:report
```

## Environment Variables

Create `.env` file from `.env.example`:

```bash
cp .env.example .env
```

Key variables:

- `APPIUM_HOST`: localhost (default)
- `APPIUM_PORT`: 4723 (default)
- `DEVICE_NAME`: Android Emulator (default)
- `APP_PACKAGE`: com.saucelabs.mydemoapp.android (default)
- `APP_ACTIVITY`: .MainActivity (default)

## Next Steps

1. **Review the guides:**

   - `README.md` - Quick overview
   - `SETUP.md` - Detailed setup
   - `FRAMEWORK_GUIDE.md` - Architecture deep-dive

2. **Understand the patterns:**

   - Read page object classes in `pages/`
   - Study test examples in `tests/`
   - Review DeviceConnector in `utils/`

3. **Set up your environment:**

   - Follow `SETUP.md` for complete setup
   - Start Appium server
   - Prepare device/emulator

4. **Run tests:**

   - Run scenario tests one by one
   - Review HTML reports
   - Verify framework works

5. **Start developing:**
   - Add new page objects
   - Create new test scenarios
   - Build your test suite!

## File Dependencies

```
tests/ ────→ fixtures/ ────→ utils/DeviceConnector ────→ Appium
  ↓            ↓
pages/ ────→ config/
  ↓
utils/
```

- Tests depend on fixtures for driver
- Tests use page objects
- Page objects use driver from test parameter
- Fixtures create driver via DeviceConnector
- DeviceConnector reads config
- Config uses environment variables

This architecture ensures:

- Clean separation of concerns
- Easy to test individual components
- Clear data flow
- Minimal dependencies
- Maximum reusability
