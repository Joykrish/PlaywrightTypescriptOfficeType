import { expect } from "@playwright/test";
import { test, Pages, sharedContextPageFactory } from "../fixture/test-fixture";
test.describe("Employee Tests happy path for task", () => {
  test.beforeEach(async ({ taskPage }) => {
    await taskPage.gotoTheURL();
  });
  test("verify Happy path for task creation", async ({ taskPage }) => {
    await taskPage.createNewTask({
      Owner: "Taylor Holmes",
      TaskListName: "Task List Alpha",
      Status: "On-hold",
      Owner_Can_Edit: "Yes",
      Assignees_Can_Edit: "No",
    });
  });

  test("verify Task column headers", async ({ taskPage }) => {
    await taskPage.verifyColumnHeaders("Owner");
    await taskPage.verifyColumnHeaders("Task List Name");
    await taskPage.verifyColumnHeaders("Status");
    await taskPage.verifyColumnHeaders("Actions");
  });
});
