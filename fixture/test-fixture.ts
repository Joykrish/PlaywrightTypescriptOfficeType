import { test as base, Browser, BrowserContext, Page } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { EmployeePage } from "../pages/EmployeePage";
import { TaskPage } from "../pages/taskPage";

export type Pages = {
  page: Page;
  context: BrowserContext;
  loginPage: LoginPage;
  employeePage: EmployeePage;
  taskPage: TaskPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  employeePage: async ({ page }, use) => {
    const employeePage = new EmployeePage(page);
    await use(employeePage);
  },
  taskPage: async ({ page }, use) => {
    const taskPage = new TaskPage(page);
    await use(taskPage);
  },
});

export const sharedContextPageFactory = async (
  browser: Browser
): Promise<Pages> => {
  const context = await browser.newContext();
  const page = await context.newPage();
  return {
    context,
    page,
    loginPage: new LoginPage(page),
    employeePage: new EmployeePage(page),
    taskPage: new TaskPage(page),
  };
};

export const expect = test.expect;
