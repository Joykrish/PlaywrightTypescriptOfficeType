import { Page, Locator, expect } from "@playwright/test";
export abstract class SelectorUtilities {
  protected page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  protected getinputByPlaceholder(placeholder: string): Locator {
    return this.page.getByPlaceholder(placeholder).first();
  }

  protected getButtonByName(text: string): Locator {
    return this.page.getByRole("button", { name: text });
  }

  getFormInputByText(labelText: string): Locator {
    return this.page
      .locator(".oxd-input-group, .oxd-input-field-bottom-space")
      .filter({ hasText: labelText })
      .locator("input, textarea")
      .first();
  }

  protected getLinkByText(text: string): Locator {
    return this.page.getByRole("link", { name: text });
  }

  protected getInputByLabel(label: string): Locator {
    return this.page.getByLabel(label);
  }

  protected getInputByPlaceholder(placeholder: string): Locator {
    return this.page.getByPlaceholder(placeholder);
  }

  protected getElementByAltText(alt: string): Locator {
    return this.page.getByAltText(alt);
  }

  protected getElementByTitle(title: string): Locator {
    return this.page.getByTitle(title);
  }

  // ✅ Role-based Selectors
  protected getHeadingByName(name: string): Locator {
    return this.page.getByRole("heading", { name });
  }

  protected getCheckboxByLabel(label: string): Locator {
    return this.page.getByRole("checkbox", { name: label });
  }

  protected getRadioByLabel(label: string): Locator {
    return this.page.getByRole("radio", { name: label });
  }

  protected getDropdownByName(name: string): Locator {
    return this.page.getByRole("combobox", { name });
  }

  // ✅ Text-based
  protected getByExactText(text: string): Locator {
    return this.page.getByText(text, { exact: true });
  }

  protected getByPartialText(text: string): Locator {
    return this.page.getByText(text, { exact: false });
  }

  // ✅ Generic CSS/XPath helpers
  protected getByCss(selector: string): Locator {
    return this.page.locator(selector);
  }

  protected getByXpath(xpath: string): Locator {
    return this.page.locator(`xpath=${xpath}`);
  }

  // ✅ Table-specific utilities
  protected getTableCell(row: number, column: number): Locator {
    return this.page.locator(
      `table tr:nth-child(${row}) td:nth-child(${column})`
    );
  }

  protected getTableRow(row: number): Locator {
    return this.page.locator(`table tr:nth-child(${row})`);
  }

  // ✅ nth-child utilities
  protected getNthElementByCss(selector: string, index: number): Locator {
    return this.page.locator(selector).nth(index);
  }

  // ✅ Input utilities
  protected getTextareaByLabel(label: string): Locator {
    return this.page.getByLabel(label, { exact: true });
  }

  protected getPasswordField(label: string = "Password"): Locator {
    return this.page.getByLabel(label);
  }

  // ✅ Button utilities with index
  protected getNthButtonByName(text: string, index: number): Locator {
    return this.page.getByRole("button", { name: text }).nth(index);
  }

  protected getRadioButtonByLabel(label: string): Locator {
    return this.page.getByRole("radio", { name: label });
  }

  protected getDatePickerByLabel(label: string): Locator {
    // OrangeHRM date pickers are label-associated inputs (text/date). Use label lookup.
    return this.page.getByLabel(label, { exact: true });
  }

  protected getFileInputByLabel(label: string): Locator {
    // File input usually tied to a visible label
    return this.page.getByLabel(label, { exact: true });
  }

  protected getToggleByLabel(label: string): Locator {
    // Some UIs use checkbox or switch role; try checkbox by label as default
    return this.page.getByRole("checkbox", { name: label });
  }

  async selectFromDropdown(labelText: string, value: string) {
    // Locate dropdown container by its label or placeholder
    const dropdown = this.page
      .locator(`.ant-select`)
      .filter({ hasText: labelText })
      .first();

    // Click to open dropdown
    await dropdown.click();

    // Locate dropdown options
    const optionLocator = this.page.locator(`.ant-select-item-option-content`, {
      hasText: value,
    });
    await optionLocator.first().click();

    // Optional verification
    //await expect(dropdown).toContainText(value);
  }
}
