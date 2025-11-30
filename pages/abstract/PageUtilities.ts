import { Page, Locator, expect } from "@playwright/test";
import { SelectorUtilities } from "./SelectorUtilities";

// types/pageLoad.ts
export interface PageLoadOptions {
  /** Wait until the document.readyState === 'complete' */
  waitForDocumentLoad?: boolean;

  /** Wait for all network requests to finish */
  waitForNetworkIdle?: boolean;

  /** Verify that no JS errors appear in the console after load */
  verifyNoConsoleErrors?: boolean;

  /** Maximum wait time (ms) for page load */
  timeoutMs?: number;

  /** Custom success message for logs */
  successMessage?: string;
}

export class PageUtilities extends SelectorUtilities {
  constructor(page: Page) {
    super(page);
  }

  // async goto() {
  //   await this.page.goto(this.path);
  // }

  // ✅ Navigation

  async waitForPageLoad(options?: PageLoadOptions): Promise<void> {
    const {
      waitForDocumentLoad = true,
      waitForNetworkIdle = true,
      verifyNoConsoleErrors = true,
      timeoutMs = 10000,
      successMessage = "✅ Page loaded successfully",
    } = options || {};

    const page = this.page;

    // --- Step 1: Wait for document ready ---
    if (waitForDocumentLoad) {
      await page.waitForFunction(() => document.readyState === "complete", {
        timeout: timeoutMs,
      });
    }

    // --- Step 2: Wait for network idle (optional) ---
    if (waitForNetworkIdle) {
      await page.waitForLoadState("networkidle", { timeout: timeoutMs });
    }

    // --- Step 3: Verify no console errors (optional) ---
    if (verifyNoConsoleErrors) {
      const consoleErrors: string[] = [];

      const listener = (msg: any) => {
        if (msg.type() === "error") {
          consoleErrors.push(msg.text());
        }
      };

      page.on("console", listener);

      // small delay to allow any late errors
      await page.waitForTimeout(500);

      page.off("console", listener);

      if (consoleErrors.length > 0) {
        console.error("❌ Console errors found:", consoleErrors);
        throw new Error(
          `Page load failed due to JS errors: ${consoleErrors.join(", ")}`
        );
      }
    }

    console.log(successMessage);
  }
  async navigationToURL(path: string) {
    await this.page.goto(path);

    await this.waitForPageLoad({
      waitForDocumentLoad: true,
      waitForNetworkIdle: true,
      verifyNoConsoleErrors: true,
      //successMessage: "",
    });
  }

  async reloadPage() {
    await this.page.reload();
  }

  async goBack() {
    await this.page.goBack();
  }

  async goForward() {
    await this.page.goForward();
  }

  // ✅ URL & Title Checks
  async verifyTitle(expected: string) {
    await expect(this.page).toHaveTitle(expected);
  }

  async verifyURLContains(path: string) {
    await expect(this.page).toHaveURL(new RegExp(path));
  }

  async verifyExactURL(expected: string) {
    await expect(this.page).toHaveURL(expected);
  }

  // ✅ Element Visibility & State
  async waitForVisible(locator: Locator) {
    await expect(locator).toBeVisible();
  }

  async waitForHidden(locator: Locator) {
    await expect(locator).toBeHidden();
  }

  async waitForEnabled(locator: Locator) {
    await expect(locator).toBeEnabled();
  }

  async waitForDisabled(locator: Locator) {
    await expect(locator).toBeDisabled();
  }

  async waitForText(locator: Locator, text: string) {
    await expect(locator).toHaveText(text);
  }

  async waitForValue(locator: Locator, value: string) {
    await expect(locator).toHaveValue(value);
  }

  // ✅ Interactions
  async clickElement(locator: Locator) {
    await locator.click();
  }

  async typeText(locator: Locator, text: string) {
    await locator.fill(text);
  }

  async pressKey(locator: Locator, key: string) {
    await locator.press(key);
  }

  async selectDropdownByValue(locator: Locator, value: string) {
    await locator.selectOption({ value });
  }

  async selectDropdownByLabel(locator: Locator, label: string) {
    await locator.selectOption({ label });
  }

  // ✅ Assertions on Elements
  async verifyElementContainsText(locator: Locator, expected: string) {
    await expect(locator).toContainText(expected);
  }

  async verifyElementAttribute(locator: Locator, name: string, value: string) {
    await expect(locator).toHaveAttribute(name, value);
  }

  async verifyElementCount(locator: Locator, count: number) {
    await expect(locator).toHaveCount(count);
  }

  async verifyElementVisible(locator: Locator) {
    await expect(locator).toBeVisible();
  }

  async verifyElementNotVisible(locator: Locator) {
    await expect(locator).not.toBeVisible();
  }

  async verifyColumnHeaders(columns: string) {
    await expect(
      this.page.getByRole("columnheader", { name: columns })
    ).toBeVisible();
  }

  async getColumnHeadersText(expectedHeaders: string[]): Promise<string[]> {
    const result: string[] = [];

    for (const header of expectedHeaders) {
      const locator = this.page.getByRole("columnheader", { name: header });
      const text = await locator.textContent();
      if (text) result.push(text.trim());
    }
    return result; // string[]
  }

  async getColumnHeadersTextandVerify(
    expectedHeaders: string[]
  ): Promise<string[]> {
    const headerLocators = this.page.getByRole("columnheader");

    // 1️⃣ Count of actual headers
    const actualCount = await headerLocators.count();
    const expectedCount = expectedHeaders.length;

    // Assertion: Count matches
    expect(actualCount).toBe(expectedCount);

    const result: string[] = [];

    // 2️⃣ Loop through expected headers & validate text
    for (let i = 0; i < expectedHeaders.length; i++) {
      const expected = expectedHeaders[i];

      // find header by accessible name
      const locator = this.page.getByRole("columnheader", { name: expected });

      await expect(locator).toBeVisible({ timeout: 5000 });
      expect(
        locator,
        `❌ Expected column header "${expected}" was not found!`
      ).toBeDefined();

      const text = await locator.textContent();
      const cleaned = text?.trim() ?? "";

      // Assertion: name matches
      expect(cleaned).toBe(expected);
      if (cleaned !== expected) {
        throw new Error(
          `❌ Header mismatch: expected "${expected}" but found "${cleaned}"`
        );
      }
    }
    return result; // final list of validated headers
  }
  // ✅ Screenshots
  async takeScreenshot(name: string) {
    await this.page.screenshot({
      path: `screenshots/${name}.png`,
      fullPage: true,
    });
  }

  // ✅ Wait Utilities
  async wait(milliseconds: number) {
    await this.page.waitForTimeout(milliseconds);
  }

  async waitForNetworkIdle() {
    await this.page.waitForLoadState("networkidle");
  }

  async getSecondMessageText() {
    const msg = this.page.locator(".ant-message-notice-content > div");

    // Wait for the first message to appear
    await expect(msg).toBeVisible();
    const firstText = (await msg.textContent())?.trim() || "";

    // Now wait until the text becomes something else (second message)
    await expect(msg).not.toHaveText(firstText, { timeout: 5000 });

    // Now whatever is there is the second message
    return (await msg.textContent())?.trim() || "";
  }

  async errorMessageValidationSecondMessage(
    expectedMessage: string,
    options?: { exactMatch?: boolean }
  ) {
    const { exactMatch = false } = options || {};

    const actualMessage = await this.getSecondMessageText();
    if (exactMatch) {
      expect(actualMessage.trim()).toBe(expectedMessage.trim());
    } else {
      expect(actualMessage.trim()).toContain(expectedMessage.trim());
    }
  }
  async enterValues(name: string, label: string) {
    await this.page
      .locator(".ant-form-item", { hasText: label })
      .locator("input#name")
      .fill(name);
  }
}
