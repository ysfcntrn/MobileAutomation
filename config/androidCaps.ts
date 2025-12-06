/**
 * Android Capabilities Configuration
 * Defines Appium capabilities for connecting to Android devices/emulators
 * Reads from environment variables with sensible defaults
 */

export const androidCaps = {
  platformName: process.env.PLATFORM_NAME || "Android",
  "appium:automationName": process.env.AUTOMATION_NAME || "UIAutomator2",
  "appium:deviceName": process.env.DEVICE_NAME || "Android Emulator",
  "appium:appPackage": process.env.APP_PACKAGE || "com.swaglabsmobileapp",
  "appium:appActivity": process.env.APP_ACTIVITY || ".SplashActivity",
  "appium:noReset": true, // Don't reinstall app, use existing installation
  "appium:autoGrantPermissions": true, // Auto-grant permissions

  // Optional: Uncomment if you have the app file
  // 'appium:app': process.env.APP_PATH || '/path/to/app.apk',
};

export const appiumServerConfig = {
  protocol: process.env.APPIUM_PROTOCOL || "http",
  hostname: process.env.APPIUM_HOST || "localhost",
  port: parseInt(process.env.APPIUM_PORT || "4723", 10),
  path: process.env.APPIUM_PATH || "/",
};
