# Running Tests & Generating HTML Reports

## Quick Start (3 Steps)

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start Appium Server (in separate terminal)

```bash
npm run appium:start
# or
npx appium
```

### Step 3: Run Tests

```bash
npm run test
```

### Step 4: View HTML Report

```bash
npm run test:report
```

---

## Available Commands

### Running Tests

| Command                  | Purpose                              |
| ------------------------ | ------------------------------------ |
| `npm run test`           | Run all tests sequentially           |
| `npm run test:scenario1` | Run only login test                  |
| `npm run test:scenario2` | Run only add-to-cart test            |
| `npm run test:scenario3` | Run only remove-from-cart test       |
| `npm run test:scenario4` | Run only checkout test               |
| `npm run test:ui`        | Run with interactive UI (watch mode) |
| `npm run test:debug`     | Run with debugger attached           |

### Reports & Results

| Command                | Purpose                     |
| ---------------------- | --------------------------- |
| `npm run test:report`  | Open HTML report in browser |
| `npm run appium:start` | Start Appium server         |

---

## Detailed Workflows

### Workflow 1: Run All Tests & Generate Report

```bash
# Terminal 1: Start Appium
npm run appium:start

# Terminal 2: Run tests (device/emulator must be ready)
npm run test

# After tests complete, view report
npm run test:report
```

**What happens:**

1. Playwright runs all 4 test scenarios
2. Each test automatically sets up/tears down WebdriverIO driver
3. HTML report is generated in `playwright-report/` folder
4. Opens in browser automatically

---

### Workflow 2: Run Single Test Scenario

```bash
# Terminal 1: Start Appium
npm run appium:start

# Terminal 2: Run specific test
npm run test:scenario2

# View results
npm run test:report
```

**Available scenarios:**

- `scenario1` - Login with valid credentials
- `scenario2` - Add product to cart
- `scenario3` - Remove product from cart
- `scenario4` - Complete checkout flow

---

### Workflow 3: Watch Mode (Interactive Testing)

```bash
# Terminal 1: Start Appium
npm run appium:start

# Terminal 2: Start Playwright UI
npm run test:ui
```

**Features:**

- Watch mode: automatically reruns tests when code changes
- Interactive UI: click to run tests, view results in real-time
- Trace viewing: replay test actions step-by-step
- Debugging: pause and inspect at any point

---

### Workflow 4: Debug a Failing Test

```bash
# Terminal 1: Start Appium
npm run appium:start

# Terminal 2: Run with debugger
npm run test:debug
```

**Features:**

- Playwright Inspector opens
- Step through test execution
- Pause at any point
- Inspect element states
- View locator selections in real-time

---

## Test Results & Reports

### HTML Report Location

```
playwright-report/
├── index.html          (Main report page)
├── data/               (Test data)
└── trace/              (Video/trace files)
```

### What's in the Report

✅ **Test Summary** - Passed/failed/skipped counts  
✅ **Detailed Results** - Each test with duration and status  
✅ **Test Steps** - Every action taken during test  
✅ **Screenshots** - Taken on failure  
✅ **Videos** - Optional test recordings  
✅ **Traces** - Step-by-step execution replay

### Opening the Report

```bash
npm run test:report
```

Or manually:

```bash
open playwright-report/index.html  # macOS
xdg-open playwright-report/index.html  # Linux
start playwright-report/index.html  # Windows
```

---

## Understanding Test Output

### Console Output (While Running)

```
running 4 tests using 1 worker

  ✓ Scenario 1: Login (2.3s)
  ✓ Scenario 2: Add Product to Cart (3.1s)
  ✓ Scenario 3: Remove Product from Cart (2.8s)
  ✓ Scenario 4: Complete Checkout (4.2s)

4 passed (12.4s)

To show HTML report, run:
  npx playwright show-report
```

### Exit Codes

- `0` - All tests passed
- `1` - At least one test failed
- `2` - Test execution error (e.g., Appium not running)

---

## Device/Emulator Requirements

### Before running tests, ensure:

```bash
# Check connected devices
adb devices

# Expected output:
# List of devices attached
# emulator-5554              device
# OR physical device UDID    device
```

### If no devices found:

**Option 1: Start Android Emulator**

```bash
# List available AVDs
emulator -list-avds

# Start AVD (e.g., Pixel_7_API_33)
emulator -avd Pixel_7_API_33

# Wait for boot (~30-60 seconds)
adb wait-for-device
```

**Option 2: Connect Physical Device**

1. Enable USB Debugging on device
2. Connect via USB cable
3. Run: `adb devices` to verify connection

---

## Troubleshooting

### Issue: "No device found"

```bash
# Check connected devices
adb devices

# If empty, start emulator or connect phone
emulator -avd Pixel_7_API_33
```

### Issue: "Appium connection failed"

```bash
# Make sure Appium is running in separate terminal
npm run appium:start

# Verify Appium is listening on localhost:4723
curl http://localhost:4723/status
```

### Issue: "Tests timeout"

- Increase timeout in `playwright.config.ts` (default: 60s)
- Check device performance (may be slow)
- Verify Appium logs for errors

### Issue: "Locators not found"

- Verify device has Sauce Labs mobile app installed
- Check app layout matches locators in page classes
- Use `npm run test:debug` to inspect selectors

---

## Running Tests in CI/CD

### GitHub Actions Example

```yaml
name: Mobile Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: "18"

      - name: Install dependencies
        run: npm install

      - name: Start Appium
        run: npm run appium:start &

      - name: Run tests
        run: npm run test

      - name: Upload report
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: test-report
          path: playwright-report/
```

---

## Environment Variables

Create `.env` file (optional):

```bash
# Device settings
DEVICE_ID=emulator-5554
PLATFORM_NAME=Android
PLATFORM_VERSION=14

# Appium settings
APPIUM_HOST=localhost
APPIUM_PORT=4723

# App settings
APP_PACKAGE=com.saucelabs.mydemoapp.android
APP_ACTIVITY=com.saucelabs.mydemoapp.android.MainActivity
```

Then in code:

```typescript
const deviceId = process.env.DEVICE_ID || "emulator-5554";
```

---

## Performance Tips

### Make Tests Faster

1. **Reduce pauses** - Remove unnecessary `pause()` calls
2. **Use single worker** - Already configured (can't parallelize mobile)
3. **Minimize retries** - Only retry flaky tests
4. **Optimize waits** - Use exact timeouts, not maximum

### Reduce Report Size

```typescript
// In playwright.config.ts
reporter: [
  ["html", { outputFolder: "playwright-report" }],
  // Disable traces/videos to save space
];
```

---

## Running Tests Locally vs CI

### Local Development

```bash
npm run test:ui       # Interactive mode, watch changes
npm run test:debug    # Step through tests
npm run test:report   # Quick verification
```

### CI/CD Pipeline

```bash
npm run test          # Full run, no UI
npm run test:report   # Generate artifact for upload
```

---

## Test Execution Timeline

Each test follows this lifecycle:

```
┌─ Test Start
│
├─ Setup (Playwright fixture)
│  └─ Create WebdriverIO driver
│     └─ Connect to Appium
│        └─ Create mobile session
│
├─ Test Execution
│  └─ Page object methods
│     └─ Click, type, wait, assert
│
├─ Cleanup (Playwright fixture)
│  └─ Delete mobile session
│     └─ Close WebdriverIO connection
│
└─ Test End (Pass/Fail)
```

**Total time per test:** ~2-5 seconds (depending on app)  
**Total time for 4 tests:** ~10-15 seconds

---

## Report Details

### HTML Report Features

1. **Summary Tab**

   - Total tests run
   - Pass/fail counts
   - Duration
   - Flakiness (retries)

2. **Test List**

   - Each test with status icon
   - Duration
   - Steps performed
   - Attachments (screenshots, videos)

3. **Test Details**

   - Full test code
   - Each action with timing
   - Before/after screenshots
   - Error messages

4. **Timeline**
   - When each test ran
   - Which worker executed it
   - Parallel vs sequential

---

## Next Steps

1. **First Time Setup:**

   ```bash
   npm install
   npm run appium:start &
   npm run test
   npm run test:report
   ```

2. **Create New Test:**

   - Copy `tests/firstTest.spec.ts`
   - Rename and modify
   - Run: `npm run test`

3. **Debug Failing Test:**

   ```bash
   npm run test:debug
   # Inspector will open, step through test
   ```

4. **Integrate with CI/CD:**
   - Add GitHub Actions workflow
   - Use commands from "CI/CD" section
   - Upload reports as artifacts

---

## Questions?

See other documentation:

- **SETUP.md** - Initial environment setup
- **FRAMEWORK_GUIDE.md** - Architecture explanation
- **QUICK_REFERENCE.md** - Code snippets
- **README.md** - Overview

Or run: `npm run test:ui` for interactive exploration!
