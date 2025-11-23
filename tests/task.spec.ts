import { expect } from "@playwright/test";
import { test, Pages, sharedContextPageFactory } from "../fixture/test-fixture";
test.describe("Employee Tests happy path for task", () => {
  test("verify Happy path for task creation", async ({ taskPage }) => {
    await taskPage.gotoTheURL();
  });
});
