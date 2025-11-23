import { BasePage } from "./abstract/BasePage";
import { Page, Locator, expect } from "@playwright/test";
import { SelectorComponents } from "./components/SelectorComponents";

type Button =
  | "Add a New Employee"
  | "Invite an Employee"
  | "Filter Employees"
  | "Next"
  | "Save";
type Input =
  | "Employee Number"
  | "First Name"
  | "Last Name"
  | "Gender"
  | "Date of Birth"
  | "Personal Tax ID"
  | "Social Insurance"
  | "National ID"
  | "Additional IDs"
  | "Driving License"
  | "Health Insurance"
  | "Joined Date"
  | "Confirmation Date"
  | "Termination Date"
  | "Work Station Id"
  | "Time Zone"
  | "Address Line 1"
  | "Address Line 2"
  | "City"
  | "Province"
  | "Zip/Postal Code"
  | "Home Phone"
  | "Mobile Phone"
  | "Work phone"
  | "Work Email"
  | "Private Email"
  | "Postal/Zip Code";
export class EmployeePage extends BasePage {
  readonly button: (name: Button) => Locator;
  readonly input: (label: Input) => Locator;
  readonly selector: SelectorComponents;
  protected path: string;
  constructor(page: Page) {
    super(page);
    this.button = (name: Button) => this.getButtonByName(name);
    this.input = (label: Input) => this.getInputByLabel(label);
    this.selector = new SelectorComponents(page);
    this.path = "?g=admin&n=employees&m=admin_Employees";
  }

  async gotoTheURL() {
    await this.navigationToURL(this.path);
  }
  async addNewEmployeePersonalDetails(employeePersonalDetails: {
    empNumber: string;
    TestFirstName: string;
    TestLastName: string;
    DOB: string;
    NationalityInfo: string;
    Gender: string;
    Marital_Status: string;
    Ethnicity: string;
  }) {
    await this.button("Add a New Employee").click();

    await this.input("Employee Number").fill(employeePersonalDetails.empNumber);
    await this.input("First Name").fill(employeePersonalDetails.TestFirstName);
    await this.input("Last Name").fill(employeePersonalDetails.TestLastName);
    await this.input("Date of Birth").fill(employeePersonalDetails.DOB);
    await this.selector.selectFromDropdownByLabel(
      "Nationality",
      employeePersonalDetails.NationalityInfo
    );
    await this.selector.selectFromDropdownByLabel(
      "Gender",
      employeePersonalDetails.Gender
    );
    await this.selector.selectFromDropdownByLabel(
      "Marital Status",
      employeePersonalDetails.Marital_Status
    );
    await this.selector.selectFromDropdownByLabel(
      "Ethnicity",
      employeePersonalDetails.Ethnicity
    );
    await this.button("Next").click();
  }

  async addNewEmployeeWorkDetails(employeeWorkDetails: {
    Employment_Status: string;
    Department: string;
    Job_Title: string;
    Pay_Grade?: string;
    Joined_Date: string;
    Confirmation_Date?: string;
    Termination_Date?: string;
    Work_Station_Id?: string;
    Time_Zone: string;
  }) {
    await this.selector.selectFromDropdownByLabel(
      "Employment Status",
      employeeWorkDetails.Employment_Status
    );
    await this.selector.selectFromDropdownByLabel(
      "Department",
      employeeWorkDetails.Department
    );
    await this.selector.selectFromDropdownByLabel(
      "Job Title",
      employeeWorkDetails.Job_Title
    );
    await this.selector.selectFromDropdownByLabel(
      "Pay Grade",
      employeeWorkDetails.Pay_Grade ?? ""
    );
    await this.input("Joined Date").fill(employeeWorkDetails.Joined_Date);
    await this.input("Confirmation Date").fill(
      employeeWorkDetails.Confirmation_Date ?? ""
    );
    await this.input("Termination Date").fill(
      employeeWorkDetails.Termination_Date ?? ""
    );
    await this.input("Work Station Id").fill(
      employeeWorkDetails.Work_Station_Id ?? ""
    );
    await this.selector.selectFromDropdownByLabel(
      "Time Zone",
      employeeWorkDetails.Time_Zone ?? ""
    );
    await this.button("Next").click();
  }

  async addNewEmployeeIdentityDetails(employeeDetails: {
    Immigration_Status: string;
    Personal_Tax_ID: string;
    Social_Insurance: string;
    National_ID?: string;
    Additional_IDs?: string;
    Driving_License?: string;
    Health_Insurance?: string;
  }) {
    await this.selector.selectFromDropdownByLabel(
      "Immigration Status",
      employeeDetails.Immigration_Status
    );
    await this.input("Personal Tax ID").fill(employeeDetails.Personal_Tax_ID);
    await this.input("Social Insurance").fill(employeeDetails.Social_Insurance);
    await this.input("National ID").fill(employeeDetails.National_ID ?? "");
    await this.input("Additional IDs").fill(
      employeeDetails.Additional_IDs ?? ""
    );
    await this.input("Driving License").fill(
      employeeDetails.Driving_License ?? ""
    );
    await this.input("Health Insurance").fill(
      employeeDetails.Health_Insurance ?? ""
    );
    await this.button("Next").click();
  }

  async addEmployeContactDetails(employeeContactDetails: {
    Address_Line1?: string;
    Address_Line2?: string;
    City?: string;
    Country: string;
    Province?: string;
    Zip_Postal_Code?: string;
    Home_Phone?: string;
    Mobile_Phone?: string;
    Work_phone?: string;
    Work_Email?: string;
    Private_Email?: string;
  }) {
    await this.input("Address Line 1").fill(
      employeeContactDetails.Address_Line1 ?? ""
    );
    await this.input("Address Line 2").fill(
      employeeContactDetails.Address_Line2 ?? ""
    );
    await this.input("City").fill(employeeContactDetails.City ?? "");
    await this.selector.selectFromDropdownByLabel(
      "Country",
      employeeContactDetails.Country
    );
    await this.selector.selectFromDropdownByLabel(
      "Province",
      employeeContactDetails.Province ?? ""
    );
    await this.input("Postal/Zip Code").fill(
      employeeContactDetails.Zip_Postal_Code ?? ""
    );
    await this.input("Home Phone").fill(
      employeeContactDetails.Home_Phone ?? ""
    );
    await this.input("Mobile Phone").fill(
      employeeContactDetails.Mobile_Phone ?? ""
    );
    await this.input("Work phone").fill(
      employeeContactDetails.Work_phone ?? ""
    );
    await this.input("Work Email").fill(
      employeeContactDetails.Work_Email ?? ""
    );
    await this.input("Private Email").fill(
      employeeContactDetails.Private_Email ?? ""
    );
    await this.button("Next").click();
    await this.button("Save").click();
  }

  async getErrorMessageByLabel(labelText: string): Promise<string | null> {
    // Locate the label by visible text
    const labelLocator = this.page.locator(`label:has-text("${labelText}")`);

    // Get the 'for' attribute (points to the input ID)
    const inputId = await labelLocator.getAttribute("for");
    if (!inputId) {
      console.warn(`⚠️ No 'for' attribute found for label: ${labelText}`);
      return null;
    }

    // Construct the dynamic error div locator (Ant Design convention)
    const errorLocator = this.page.locator(
      `#${inputId}_help .ant-form-item-explain-error`
    );

    if (await errorLocator.isVisible()) {
      return (await errorLocator.textContent())?.trim() || null;
    }

    return null;
  }
}
