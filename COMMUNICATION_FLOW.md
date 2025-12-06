# Complete Communication Pattern & Architecture Diagram

## 🔄 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         TEST FILE                                    │
│                  (scenario1.login.spec.ts)                           │
│                                                                       │
│  • Imports { driver } from fixtures                                  │
│  • Creates page objects: new LoginScreen(driver)                     │
│  • Calls page methods: await loginScreen.login(...)                  │
│  • Makes assertions: expect(...).toBe(true)                          │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             │ Uses { driver }
                             ↓
┌─────────────────────────────────────────────────────────────────────┐
│                   PLAYWRIGHT FIXTURES                                │
│                  (fixtures/testFixtures.ts)                          │
│                                                                       │
│  • Extends Playwright test with 'driver' fixture                     │
│  • Runs BEFORE test: Creates DeviceConnector instance                │
│  • Calls connector.connect()                                         │
│  • Provides driver to test                                           │
│  • Runs AFTER test: Calls connector.disconnect()                     │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             │ Creates & manages
                             ↓
┌─────────────────────────────────────────────────────────────────────┐
│                    PAGE OBJECTS                                      │
│              (pages/LoginScreen.ts, etc)                             │
│                                                                       │
│  • Extend BasePage class                                             │
│  • Receive driver in constructor                                     │
│  • Store element selectors                                           │
│  • Provide high-level action methods                                 │
│  • Call WebdriverIO methods on driver                                │
│                                                                       │
│  Example:                                                            │
│    await this.click(selector)                                        │
│    → calls this.driver.$(selector).click()                           │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             │ Uses driver
                             ↓
┌─────────────────────────────────────────────────────────────────────┐
│                DEVICE CONNECTOR                                      │
│               (utils/DeviceConnector.ts)                             │
│                                                                       │
│  • Instantiated by fixture                                           │
│  • Calls: remote(appiumConfig)                                       │
│  • Connects to Appium server                                         │
│  • Returns WebdriverIO driver instance                               │
│  • Manages retry logic for flaky connections                         │
│  • Cleans up session when done                                       │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             │ Creates connection
                             ↓
┌─────────────────────────────────────────────────────────────────────┐
│                   APPIUM SERVER                                      │
│              (Running on localhost:4723)                             │
│                                                                       │
│  • Receives WebdriverIO commands                                     │
│  • Translates to Android UIAutomator2 commands                       │
│  • Sends to device/emulator                                          │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             │ Controls
                             ↓
┌─────────────────────────────────────────────────────────────────────┐
│               ANDROID DEVICE / EMULATOR                              │
│                                                                       │
│  • Receives UIAutomator2 commands                                    │
│  • Performs actual UI interactions                                   │
│  • Returns element info, text, status                                │
│  • Sends back to Appium                                              │
│                                                                       │
│  ┌────────────────────────────────────┐                              │
│  │        NATIVE ANDROID APP          │                              │
│  │  (Saucelabs Demo App or your app)  │                              │
│  │                                    │                              │
│  │  • Button clicked                  │                              │
│  │  • Text entered                    │                              │
│  │  • Screen changed                  │                              │
│  │  • Elements queried                │                              │
│  └────────────────────────────────────┘                              │
└──────────────────────────────────────────────────────────────────────┘
```

## 🔗 Communication Chain (Step by Step)

### 1. Test Starts

```typescript
test("Login Test", async ({ driver }) => {
  // Playwright fixture provides 'driver' parameter
});
```

### 2. Fixture Runs (Before Test)

```typescript
// fixtures/testFixtures.ts
driver: async ({}, use) => {
  const connector = new DeviceConnector();
  const driver = await connector.connect(); // ← Connect to Appium
  await use(driver); // ← Provide driver to test
  await connector.disconnect(); // ← Cleanup after test
};
```

### 3. Connection Established

```typescript
// utils/DeviceConnector.ts
async connect(): Promise<Browser> {
  this.driver = await remote({
    ...appiumServerConfig,  // {host: 'localhost', port: 4723, ...}
    capabilities: androidCaps  // {platformName: 'Android', ...}
  });
  return this.driver;
}
```

### 4. WebdriverIO Connects to Appium

```
WebdriverIO sends:
POST /session
{
  "capabilities": {
    "alwaysMatch": {
      "platformName": "Android",
      "appium:automationName": "UIAutomator2",
      "appium:deviceName": "Android Emulator",
      "appium:appPackage": "com.saucelabs.mydemoapp.android",
      "appium:appActivity": ".MainActivity"
    }
  }
}

Appium responds:
200 OK
{
  "value": {
    "sessionId": "abc123...",
    "capabilities": {...}
  }
}
```

### 5. App Launches on Device

```
Appium calls UIAutomator2:
→ Launch app with given package and activity
→ Return control to WebdriverIO with session ID
```

### 6. Test Uses Driver

```typescript
const loginScreen = new LoginScreen(driver); // Pass driver to page object
await loginScreen.login("user@example.com", "password"); // Call action
```

### 7. Page Object Uses Driver

```typescript
// pages/LoginScreen.ts
async login(username: string, password: string): Promise<void> {
  await this.setValue(this.usernameInput, username);
  // ↓ Calls BasePage method
}

// pages/BasePage.ts
protected async setValue(selector: string, value: string): Promise<void> {
  const element = this.driver.$(selector);  // Find element via driver
  await element.setValue(value);  // WebdriverIO method on element
  // ↓ Sends command to Appium
}
```

### 8. WebdriverIO Sends Commands to Appium

```
WebdriverIO sends:
POST /session/{sessionId}/element
{
  "using": "xpath",
  "value": "//android.widget.EditText[@content-desc='test-Username']"
}

Appium responds:
{
  "value": {
    "ELEMENT": "element-123"
  }
}

WebdriverIO sends:
POST /session/{sessionId}/element/element-123/value
{
  "value": ["user@example.com"]
}
```

### 9. Appium Sends to Device

```
Appium uses UIAutomator2:
→ Find element with xpath
→ Set text value on element
→ Return status back to WebdriverIO
```

### 10. Device Performs Action

```
Android UIAutomator2:
→ Finds EditText element with description 'test-Username'
→ Sets its value to 'user@example.com'
→ Sends acknowledgement back to Appium
```

### 11. Response Returns

```
Appium → WebdriverIO → Page Object → Test
Status: Success ✓

Test continues with next action
```

### 12. Test Completes

```typescript
// All assertions passed
});
// ↓ Fixture cleanup runs
```

### 13. Fixture Cleanup

```typescript
// fixtures/testFixtures.ts
await connector.disconnect(); // ← Closes Appium session
```

### 14. Session Terminated

```
WebdriverIO sends:
DELETE /session/{sessionId}

Appium responds:
200 OK

Appium closes app and releases device
```

## 📦 Information Flow

### Forward (Test → Device)

```
Test Code
  ↓
Page Object Method Call
  ↓
BasePage WebdriverIO Call
  ↓
driver.$(selector).click()
  ↓
WebdriverIO JSON Protocol
  ↓
HTTP POST to http://localhost:4723
  ↓
Appium Server
  ↓
UIAutomator2 Command
  ↓
Android Device
  ↓
UI Action Executed
```

### Backward (Device → Test)

```
Android Device
  ↓
UIAutomator2 Response
  ↓
Appium Server
  ↓
HTTP Response
  ↓
WebdriverIO Promise
  ↓
Page Object Returns Value
  ↓
Test Assertion/Use
```

## 🔐 Type Safety Flow

```
Test Parameter
  ↓ { driver: Browser }
Page Constructor
  ↓ (driver: Browser) => { ... }
Driver Methods
  ↓ driver.$(selector): Element
Element Methods
  ↓ element.click(): Promise<void>
Full Type Safety
  ↓ TypeScript catches errors at compile time
```

## 🧩 Component Integration

### Configuration Component

```
.env file or environment variables
     ↓
config/androidCaps.ts
     ↓ Provides capabilities
DeviceConnector.connect()
```

### Connection Component

```
DeviceConnector class
     ↓
Manages connection lifecycle
     ↓
Exposes driver instance
```

### Fixture Component

```
testFixtures.ts
     ↓
Wraps DeviceConnector
     ↓
Provides driver to tests
```

### Test Component

```
Page Object Classes
     ↓ (Receive driver)
Test Cases
     ↓ (Use page objects)
Assertions & Expectations
```

## 🎯 Message Protocol

```
1. Test sends command through page object
2. Page object calls WebdriverIO method
3. WebdriverIO serializes to JSON protocol
4. HTTP POST to Appium server
5. Appium parses JSON and UIAutomator2 command
6. Device executes command
7. Device returns result
8. Appium serializes response JSON
9. HTTP response to WebdriverIO
10. WebdriverIO deserializes and returns Promise
11. Page object returns result to test
12. Test uses result in assertion
```

## 📊 Session Lifecycle

```
Test Starts
     ↓
Fixture Setup Runs
     ↓
DeviceConnector.connect()
     ↓
WebdriverIO.remote(config)
     ↓
Create Appium Session
     ↓
Launch App on Device
     ↓
Session Ready ✓
     ↓
Test Runs (Test Code)
     ↓
Perform Interactions
     ↓
Make Assertions
     ↓
Test Completes
     ↓
Fixture Cleanup Runs
     ↓
DeviceConnector.disconnect()
     ↓
Delete Session via Appium
     ↓
App Closed
     ↓
Session Destroyed ✓
```

## 🔄 Retry Logic in DeviceConnector

```
connect() called
     ↓
Attempt 1: Try WebdriverIO.remote()
  ├─ Success? → Return driver
  └─ Fail? → Wait 2000ms
                    ↓
Attempt 2: Try WebdriverIO.remote()
  ├─ Success? → Return driver
  └─ Fail? → Wait 2000ms
                    ↓
Attempt 3: Try WebdriverIO.remote()
  ├─ Success? → Return driver
  └─ Fail? → Throw error
                    ↓
Test fails with helpful error message
```

## 🎓 Learning the Flow

1. **Start with tests** (`tests/scenario1.login.spec.ts`)

   - Understand what a test looks like
   - See how driver is used

2. **Study page objects** (`pages/LoginScreen.ts`)

   - See how page objects wrap driver
   - Understand selector organization

3. **Review BasePage** (`pages/BasePage.ts`)

   - Common WebdriverIO methods
   - Helper functions

4. **Examine fixtures** (`fixtures/testFixtures.ts`)

   - How driver is created
   - Setup and teardown

5. **Check DeviceConnector** (`utils/DeviceConnector.ts`)

   - Connection management
   - Error handling

6. **Review config** (`config/androidCaps.ts`)
   - Capabilities definition
   - Environment variables

---

**Key Insight**: The entire flow ensures that:

- Tests are clean and readable
- Device interactions are properly managed
- Connection lifecycle is handled automatically
- Errors are caught and reported clearly
- Code is type-safe and maintainable
