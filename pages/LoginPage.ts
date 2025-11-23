import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./abstract/BasePage";

type Input = "Enter username or email" | "Enter password";
type Button = "Log in ";
type Text = "IceHrm";

export class LoginPage extends BasePage {
  readonly input: (label: Input) => Locator;
  readonly button: (name: Button) => Locator;
  readonly text: (text: Text) => Locator;

  constructor(page: Page) {
    super(page);
    this.button = (name: Button) => this.getButtonByName(name);
    this.input = (label: Input) => {
      if (label === "Enter username or email")
        return this.getinputByPlaceholder(label);
      if (label === "Enter password") return this.getinputByPlaceholder(label);
      return this.page.getByLabel(label);
    };
    this.text = (text: Text) => this.getByExactText(text);
  }
  async openURL() {
    await this.navigationToURL("/");
  }

  async login(username: string, password: string) {
    await this.input("Enter username or email").fill(username);
    await this.input("Enter password").fill(password);
    await this.button("Log in ").click();
  }

  async verifyLoginSuccessByLogoTextCheckOne(expected: string) {
    const logoText = this.page.locator("a+div");
    this.verifyElementContainsText(logoText, expected);
  }
  async verifyLoginSuccessByLogoTextCheckTwo(expected: string) {
    this.verifyElementContainsText(this.text("IceHrm"), expected);
  }
}
