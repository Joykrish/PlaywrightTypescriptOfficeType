//import { test as setup } from "@playwright/test";
import { test as setup } from "../fixture/test-fixture";

//import { LoginData } from "../tests/loginData";

setup(
  "Login into the application store the session",
  async ({ page, loginPage }) => {
    await loginPage.openURL();
    await loginPage.login(process.env.USERNAME1!, process.env.PASSWORD!);
    await page.context().storageState({ path: "storageState.json" });
    console.log("in setup");
  }
);
