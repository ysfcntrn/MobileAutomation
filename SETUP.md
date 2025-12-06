# Setup Instructions

## Prerequisites

Before starting, ensure you have:

- **Node.js 16+** installed
- **npm** or **yarn** for package management
- **Java JDK 8+** (for Appium and Android tools)
- **Android SDK** installed and configured
- **Android Emulator** set up or physical device connected
- **Appium** server (can be installed via npm)

## Step 1: Install Dependencies

```bash
cd mobile-automation
npm install
```

This will install:

- `@playwright/test` - Test runner
- `webdriverio` - WebdriverIO client for Appium
- `appium` - Mobile automation server (optional, can run separately)

## Step 2: Configure Environment

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your device/server details
# Default settings should work for local Appium server
```

## Step 3: Start Appium Server

In a separate terminal:

```bash
# Option 1: Using installed npm package
npx appium

# Option 2: Using global appium installation
appium

# Server should start on http://localhost:4723
```

You should see:

```
[Appium] Welcome to Appium v2.x.x
[Appium] Server listening on http://localhost:4723
```

## Step 4: Prepare Android Device/Emulator

### Option A: Android Emulator

```bash
# List available emulators
emulator -list-avds

# Start emulator
emulator -avd <emulator_name>

# Or use Android Studio to start emulator
```

### Option B: Physical Device

```bash
# Connect device via USB
# Enable Developer Mode and USB Debugging on device

# Verify connection
adb devices
```

## Step 5: Install App on Device

```bash
# Download the app APK (for testing with Sauce Labs demo app)
# Or adjust APP_PACKAGE and APP_ACTIVITY in config/androidCaps.ts

# Install via adb (if you have APK)
adb install path/to/app.apk
```

## Step 6: Run Tests

```bash
# Run all tests
npm run test

# Run specific scenario
npm run test:scenario1

# Run with UI mode (watch)
npm run test:ui

# Run with debugger
npm run test:debug
```

## Step 7: View Results

```bash
# Open HTML report
npm run test:report

# Or view in terminal during execution with --ui flag
```

## Troubleshooting

### "Device not found"

```bash
# Verify Appium is running
curl http://localhost:4723/status

# Check ADB connection
adb devices

# Ensure emulator/device is running
```

### "Element not found"

1. Use Appium Inspector to find correct selectors
2. Update selectors in page objects
3. Add proper waits before interaction

### "Connection refused"

1. Check Appium server is running on correct port
2. Verify APPIUM_HOST and APPIUM_PORT in .env
3. Check firewall isn't blocking port 4723

### "App not launching"

1. Verify APP_PACKAGE and APP_ACTIVITY in config/androidCaps.ts
2. Ensure app is installed on device: `adb shell pm list packages`
3. Check app hasn't been uninstalled

## Next Steps

1. Review `README.md` for framework overview
2. Check `FRAMEWORK_GUIDE.md` for detailed architecture
3. Look at existing test files in `tests/` for examples
4. Run scenario tests one by one to verify setup
5. Start writing your own tests!

## Quick Command Reference

| Command                | Purpose                |
| ---------------------- | ---------------------- |
| `npm run test`         | Run all tests          |
| `npm run test:ui`      | Run with UI mode       |
| `npm run test:debug`   | Debug tests            |
| `npm run test:report`  | View HTML report       |
| `npm run appium:start` | Start Appium server    |
| `adb devices`          | List connected devices |
| `emulator -list-avds`  | List emulators         |

## Need Help?

- Check `FRAMEWORK_GUIDE.md` for architecture details
- Review existing page objects in `pages/` for patterns
- Look at test examples in `tests/` for usage
- Check Appium documentation: https://appium.io/docs/en/latest/
- WebdriverIO docs: https://webdriver.io/docs/android-native-app-testing/
