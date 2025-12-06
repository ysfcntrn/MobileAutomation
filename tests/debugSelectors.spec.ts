/**
 * Debug Selectors Test
 * Purpose: Dump page source and extract likely product title and add-to-cart nodes
 * Run: npx playwright test tests/debugSelectors.spec.ts --headed (if supported)
 */

import { test } from "../fixtures/testFixtures";
import * as fs from "fs";

// Simple xpath patterns to probe
const xpathCandidates = [
  '//android.widget.TextView[contains(@text,"Sauce")]',
  '//android.widget.TextView[contains(@content-desc,"title")]',
  '//android.widget.Button[contains(@text,"ADD")]',
  '//android.widget.Button[contains(@content-desc,"ADD")]',
  '//android.view.ViewGroup[contains(@content-desc,"Cart")]',
];

test("Debug: Dump selectors and candidates", async ({ driver }) => {
  await driver.pause(4000); // allow splash to finish

  const activity = await driver.getCurrentActivity();
  console.log(`🔍 Current activity: ${activity}`);

  // Page source dump (write to file for offline inspection)
  const source = await driver.getPageSource();
  console.log(`🔍 Page source length: ${source.length}`);
  const dumpPath = `${process.cwd()}/debug-page-source.xml`;
  try {
    fs.writeFileSync(dumpPath, source, { encoding: "utf-8" });
    console.log(`📝 Page source written to: ${dumpPath}`);
  } catch (e) {
    console.log(`⚠️ Failed to write page source: ${(e as Error).message}`);
  }

  // Filter lines that might hint at add/remove/cart buttons
  const interestingTokens = ["ADD", "REMOVE", "Cart", "title", "Sauce"];
  const lines = source.split(/\n/);
  let printed = 0;
  for (const line of lines) {
    if (interestingTokens.some((t) => line.includes(t))) {
      console.log(`SRC> ${line.trim().slice(0, 220)}`);
      printed++;
      if (printed >= 40) break; // cap output
    }
  }

  // Try each candidate
  for (const xp of xpathCandidates) {
    try {
      const els = await driver.$$(xp);
      console.log(`Candidate '${xp}' -> count: ${els.length}`);
      // Log first 3 texts if any
      for (let i = 0; i < Math.min(3, els.length); i++) {
        try {
          const t = await els[i].getText();
          console.log(`  [${i}] text='${t}'`);
        } catch {
          console.log(`  [${i}] <no text>`);
        }
      }
    } catch (e) {
      console.log(`Error querying '${xp}': ${(e as Error).message}`);
    }
  }

  // Direct accessibility id probes (without ~ prefix - driver.$("~id") handles)
  const accessibilityIds = [
    "test-Item title",
    "test-Item",
    "test-Inventory item",
    "test-Cart",
    "test-ADD TO CART",
    "ADD TO CART",
    "test-REMOVE",
    "REMOVE",
  ];
  for (const acc of accessibilityIds) {
    try {
      const el = await driver.$(`~${acc}`);
      const exists = await el.isExisting();
      console.log(`AccId '${acc}' exists: ${exists}`);
      if (exists) {
        try {
          console.log(`  text='${await el.getText()}'`);
        } catch {}
      }
    } catch (e) {
      console.log(`Error accId '${acc}': ${(e as Error).message}`);
    }
  }

  // Phase 2: If any product titles exist, click first product to enter detail view
  try {
    const productTitleEls = await driver.$$(
      '//android.widget.TextView[@content-desc="test-Item title"]'
    );
    if (productTitleEls.length) {
      await productTitleEls[0].click();
      console.log("🔄 Opened first product detail");
      await driver.pause(1500);
      const detailSource = await driver.getPageSource();
      const detailLines = detailSource.split(/\n/);
      console.log(`🔍 Detail source length: ${detailSource.length}`);
      let dPrinted = 0;
      for (const line of detailLines) {
        if (["ADD", "REMOVE", "BACK", "Cart"].some((t) => line.includes(t))) {
          console.log(`DETAIL> ${line.trim().slice(0, 200)}`);
          if (++dPrinted >= 25) break;
        }
      }
    } else {
      console.log("⚠️ No product title elements found for detail phase");
    }
  } catch (e) {
    console.log(`⚠️ Detail phase error: ${(e as Error).message}`);
  }

  // Phase 3: Attempt to open cart and capture cart screen source
  try {
    const cartEl = await driver.$(
      '//android.view.ViewGroup[@content-desc="test-Cart"]'
    );
    if (await cartEl.isExisting()) {
      await cartEl.click();
      console.log("🛒 Opened cart screen");
      await driver.pause(1500);
      const cartSource = await driver.getPageSource();
      console.log(`🔍 Cart source length: ${cartSource.length}`);
      const cartLines = cartSource.split(/\n/);
      let cPrinted = 0;
      for (const line of cartLines) {
        if (
          ["REMOVE", "CHECKOUT", "Cart", "Description"].some((t) =>
            line.includes(t)
          )
        ) {
          console.log(`CART> ${line.trim().slice(0, 200)}`);
          if (++cPrinted >= 30) break;
        }
      }
    } else {
      console.log("⚠️ Cart element not found for cart phase");
    }
  } catch (e) {
    console.log(`⚠️ Cart phase error: ${(e as Error).message}`);
  }
});
