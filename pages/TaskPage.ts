import { Locator, Page } from "@playwright/test";
import { BasePage } from "./abstract/BasePage";

type Button = "Add New";
export class TaskPage extends BasePage {
  readonly button: (name: Button) => Locator;
  protected path: string;
  constructor(page: Page) {
    super(page);
    this.button = (name: Button) => this.getButtonByName(name);
    this.path =
      "https://icehrmpro.gamonoid.com/?g=extension&n=tasks|admin&m=admin_Employees";
  }

  async gotoTheURL() {
    await this.navigationToURL(this.path);
  }
}
