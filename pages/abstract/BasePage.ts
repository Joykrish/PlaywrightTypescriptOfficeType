import { Page } from "@playwright/test";
import { PageUtilities } from "./PageUtilities";

export class BasePage extends PageUtilities {
  constructor(page: Page) {
    super(page);
  }
}
