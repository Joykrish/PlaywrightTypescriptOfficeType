import { test } from "../fixture/test-fixture";

test.describe("Login Tests", () => {
  test("Valid Login Test", async ({ loginPage }) => {
    await loginPage.openURL();
    await loginPage.verifyLoginSuccessByLogoTextCheckOne("IceHrm");
    await loginPage.verifyLoginSuccessByLogoTextCheckTwo("IceHrm");
  });
});
