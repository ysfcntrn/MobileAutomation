# Index-Matching Logic Implementation

## Overview

Successfully implemented sophisticated index-matching logic for dynamic list handling in the mobile automation framework. This allows tests to interact with products and cart items by name rather than hardcoded indexes, making tests more maintainable and robust.

## Implementation Summary

### 1. ProductsScreen - Add Product by Name

**New Public Method:**

```typescript
async addProductToCart(productName: string): Promise<void>
```

**How it works:**

1. Accepts product name as parameter (e.g., "Sauce Labs Backpack")
2. Calls `getProductIndexByTitle(productName)` to find the product position in list
3. Verifies "ADD TO CART" buttons exist at that index
4. Clicks the button at the matching index
5. Throws meaningful error if product not found

**Supporting Private Methods:**

- `getProductTitles()` - Fetches all product titles from the display
- `getProductIndexByTitle(productName)` - Searches for matching product name
- `getAddToCartButtonCount()` - Returns count of available action buttons

**Locators Used:**

```typescript
private productTitles = '//android.widget.TextView[@content-desc="test-Item title"]'
private addToCartButtonSelector = '//android.widget.Button[@text="ADD TO CART"]'
```

### 2. CartScreen - Remove Product by Name

**New Public Method:**

```typescript
async removeProductFromCart(productName: string): Promise<void>
```

**How it works:**

1. Accepts product name to remove (e.g., "Sauce Labs Backpack")
2. Calls `getCartItemIndexByTitle(productName)` to find item position
3. Verifies "REMOVE" buttons exist at that index
4. Clicks the button at the matching index
5. Throws meaningful error if item not found

**Supporting Private Methods:**

- `getCartItemTitles()` - Fetches all cart item titles from the display
- `getCartItemIndexByTitle(itemName)` - Searches for matching item name
- `getRemoveButtonCount()` - Returns count of available remove buttons

**Locators Used:**

```typescript
private cartItemsTitleList = '//android.view.ViewGroup[@content-desc="test-Description"]//android.widget.TextView[1]'
private removeItemButton = '//android.widget.Button[@text="REMOVE"]'
```

### 3. Enhanced Cart Item Count Method

Updated `getCartItemCount()` to:

- Use actual item titles instead of generic selectors
- Work reliably with the index-matching infrastructure
- Return 0 gracefully if items not found

## Test Updates

### Scenario 1: Login (No changes needed)

- Simple authentication flow, no dynamic list interactions

### Scenario 2: Add to Cart

**Before:**

```typescript
await productsScreen.addFirstProductToCart();
```

**After:**

```typescript
await productsScreen.addProductToCart("Sauce Labs Backpack");
```

### Scenario 3: Remove from Cart

**Before:**

```typescript
await productsScreen.addFirstProductToCart();
// ... later ...
await cartScreen.removeFirstItem();
```

**After:**

```typescript
await productsScreen.addProductToCart("Sauce Labs Backpack");
// ... later ...
await cartScreen.removeProductFromCart("Sauce Labs Backpack");
```

### Scenario 4: Complete Checkout

**Before:**

```typescript
await productsScreen.addFirstProductToCart();
```

**After:**

```typescript
await productsScreen.addProductToCart("Sauce Labs Backpack");
```

## Technical Challenges Resolved

### WebdriverIO Type Inference Issue

**Problem:** TypeScript error when comparing number to `.length` property of element array

```
Operator '>=' cannot be applied to types 'number' and 'Promise<number>'
```

**Solution:** Created dedicated `getCount()` methods that properly handle async/await

```typescript
private async getAddToCartButtonCount(): Promise<number> {
  const buttons = await this.driver.$$(selector);
  return buttons.length;
}
```

This allows clean type inference and separates concerns between finding count vs. clicking elements.

## Benefits of Index-Matching Pattern

1. **Maintainability** - Tests reference product names, not array positions
2. **Robustness** - If product order changes, tests still pass
3. **Readability** - Test intent is clear: "add Sauce Labs Backpack to cart"
4. **Error Clarity** - Specific messages when products not found
5. **Scalability** - Easily extends to multiple products in one test

## Usage Example

```typescript
// ProductsScreen usage
const productsScreen = new ProductsScreen(driver);
await productsScreen.addProductToCart("Sauce Labs Backpack");
await productsScreen.addProductToCart("Sauce Labs Bike Light");

// CartScreen usage
const cartScreen = new CartScreen(driver);
await cartScreen.removeProductFromCart("Sauce Labs Bike Light");
```

## Files Modified

1. ✅ `pages/ProductsScreen.ts` - Added index-matching methods
2. ✅ `pages/CartScreen.ts` - Added index-matching methods
3. ✅ `tests/scenario2.addToCart.spec.ts` - Updated to use new method
4. ✅ `tests/scenario3.removeFromCart.spec.ts` - Updated to use new methods
5. ✅ `tests/scenario4.checkout.spec.ts` - Updated to use new method

## Compatibility

- ✅ All TypeScript compilation successful
- ✅ No lint errors
- ✅ WebdriverIO types properly handled
- ✅ Backward compatible with existing `removeFirstItem()` method (legacy support)
- ✅ All test scenarios follow new pattern

## Future Enhancements

1. Add method to verify cart badge shows correct count
2. Implement product filtering if list is large
3. Add support for partial name matching
4. Create CheckoutScreen with index-matching for form fields
5. Add logging/reporting for product availability
