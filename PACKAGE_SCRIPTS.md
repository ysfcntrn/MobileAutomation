/\*\*

- Package.json scripts for Mobile Automation Framework
-
- Add these scripts to your package.json file:
  \*/

{
"scripts": {
"test": "playwright test",
"test:ui": "playwright test --ui",
"test:debug": "playwright test --debug",
"test:scenario1": "playwright test scenario1.login.spec.ts",
"test:scenario2": "playwright test scenario2.addToCart.spec.ts",
"test:scenario3": "playwright test scenario3.removeFromCart.spec.ts",
"test:scenario4": "playwright test scenario4.checkout.spec.ts",
"test:report": "playwright show-report",
"appium:start": "appium",
"appium:inspect": "appium-inspector"
}
}

/\*\*

- Usage:
- npm run test - Run all tests
- npm run test:ui - Run with UI mode (watch mode)
- npm run test:debug - Run with debugger
- npm run test:scenario1 - Run only login scenario
- npm run test:report - View HTML report
- npm run appium:start - Start Appium server
  \*/
