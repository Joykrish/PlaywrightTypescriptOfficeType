// pages/components/SelectorComponents.ts
import { Locator, Page, expect } from "@playwright/test";

/**
 * Allowed dropdown labels for the application.
 * Update this union when new dropdown labels are added.
 */
export type Dropdown =
  | "Nationality"
  | "Gender"
  | "Marital Status"
  | "Ethnicity"
  | "Immigration Status"
  | "Employment Status"
  | "Department"
  | "Job Title"
  | "Pay Grade"
  | "Time Zone"
  | "Country"
  | "Province"
  | "Owner"
  | "Status"
  | "Owner Can Edit"
  | "Assignees Can Edit";

/**
 * SelectorComponents
 * - selectFromDropdownByLabel now enforces allowed dropdown labels via `Dropdown` type.
 */
export class SelectorComponents {
  page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Select a value from an AntD dropdown identified by a label text inside the .ant-select container.
   * NOTE: labelText is strongly typed as Dropdown.
   */
  async selectFromDropdownByLabel(labelText: Dropdown, value: string) {
    // find the specific dropdown root by label text (scoped)
    if (value) {
      const dropdown = this.page
        .locator(`.ant-select`)
        .filter({ hasText: labelText })
        .first();

      // open
      await dropdown.click();

      // target the active combobox input (aria-expanded=true ensures we get the correct one)
      const combo = this.page
        .locator('input[role="combobox"][aria-expanded="true"]')
        .first();
      await expect(combo).toBeVisible({ timeout: 5000 });

      // type value to filter options (searchable selects)
      await combo.fill(value);

      // click matching option in the panel
      const options = this.page.locator(".ant-select-item-option-content");
      await options.filter({ hasText: value }).first().click();

      // verify selection inside the same dropdown root (do not rely on global selectors)
      // prefer scoped selection item inside the dropdown root
      const selectedInRoot = dropdown
        .locator(".ant-select-selection-item")
        .first();
      if ((await selectedInRoot.count()) > 0) {
        const selText = (await selectedInRoot.textContent())?.trim() ?? "";
        console.log("Selected Option Text (scoped):", selText);
        expect(selText).toContain(value);
        return;
      }

      // fallback: check global selection item (if UI uses a different structure)
      const dropdownClosed = await this.page
        .locator(`.ant-select-selection-item[title='${value}']`)
        .first()
        .textContent();
      console.log("Selected Option Text (global fallback):", dropdownClosed);
      expect(dropdownClosed).toContain(value);
    }
  }
}
