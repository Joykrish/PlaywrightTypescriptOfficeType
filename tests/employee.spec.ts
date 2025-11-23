import { expect } from "@playwright/test";
import { test, Pages, sharedContextPageFactory } from "../fixture/test-fixture";
let shared: Pages;
test.describe("Employee Tests", () => {
  test("Addition of Employee", async ({ employeePage }) => {
    await employeePage.gotoTheURL();

    await employeePage.addNewEmployeePersonalDetails({
      empNumber: Math.floor(Math.random() * 10000)
        .toString()
        .padStart(4, "0"),
      TestFirstName: "TestFirstName",
      TestLastName: "TestLastName",
      DOB: "1990-01-15",
      NationalityInfo: "Indian",
      Gender: "Male",
      Marital_Status: "Married",
      Ethnicity: "Asian American",
    });
    await employeePage.addNewEmployeeIdentityDetails({
      Immigration_Status: "Permanent Resident",
      Personal_Tax_ID: "testPersonalTaxID123",
      Social_Insurance: "testSocialInsurance123",
      National_ID: "testNationalID123",
      Health_Insurance: "testHealthInsurance123",
    });

    await employeePage.addNewEmployeeWorkDetails({
      Employment_Status: "Full Time Permanent",
      Job_Title: "QA Engineer",
      Department: "QA Team",
      Joined_Date: "2022-11-23",
      Time_Zone: "(GMT+04:00) Indian/Reunion",
    });
    await employeePage.addEmployeContactDetails({
      Country: "Greenland",
    });

    await employeePage.errorMessageValidationSecondMessage(
      "New employee profile created. Please find the new employee profile at the end of the list",
      { exactMatch: true }
    );
  });
});

test.describe("Employee Tests sad path for confirmation messages", () => {
  test.beforeAll(async ({ browser }) => {
    shared = await sharedContextPageFactory(browser);
  });
  test.afterAll(async () => {
    await shared.context.close();
  });
  test.beforeEach(async () => {
    await shared.employeePage.gotoTheURL();
    await shared.employeePage.button("Add a New Employee").click();
  });
  test("verify Sad path for mandatory test cases", async () => {
    await shared.employeePage.button("Next").click();
    await shared.employeePage.wait(1000);

    expect(await shared.employeePage.getErrorMessageByLabel("First Name")).toBe(
      "First Name: is required"
    );
    expect(await shared.employeePage.getErrorMessageByLabel("Last Name")).toBe(
      "Last Name: is required"
    );
    expect(
      await shared.employeePage.getErrorMessageByLabel("Nationality")
    ).toBe("Nationality: is required");
    expect(
      await shared.employeePage.getErrorMessageByLabel("Date of Birth")
    ).toBe("Date of Birth: is required");
    expect(await shared.employeePage.getErrorMessageByLabel("Gender")).toBe(
      "Gender: is required"
    );
    expect(
      await shared.employeePage.getErrorMessageByLabel("Marital Status")
    ).toBe("Marital Status: is required");
  });
});
