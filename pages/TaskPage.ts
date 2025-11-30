import { Locator, Page } from "@playwright/test";
import { BasePage } from "./abstract/BasePage";
import { SelectorComponents } from "./components/SelectorComponents";

type Button = "Add New" | "Save";
type Input = "Task List Name";
export class TaskPage extends BasePage {
  readonly button: (name: Button) => Locator;
  readonly selector: SelectorComponents;
  readonly input: (label: Input) => Locator;
  protected path: string;
  constructor(page: Page) {
    super(page);
    this.button = (name: Button) => this.getButtonByName(name);
    this.path =
      "https://icehrmpro.gamonoid.com/?g=extension&n=tasks|admin&m=admin_Employees";
    this.selector = new SelectorComponents(page);
    this.input = (label: Input) => this.getInputByLabel(label);
  }

  async gotoTheURL() {
    await this.navigationToURL(this.path);
  }
  async createNewTask(task: {
    Owner: string;
    TaskListName: string;
    Status: string;
    Owner_Can_Edit: string;
    Assignees_Can_Edit: string;
  }) {
    await this.button("Add New").click();
    await this.selector.selectFromDropdownByLabel("Owner", task.Owner);
    // await this.input("Task List Name").fill(task.TaskListName);
    this.enterValues(task.TaskListName, "Task List Name");
    await this.selector.selectFromDropdownByLabel("Status", task.Status);
    await this.selector.selectFromDropdownByLabel(
      "Owner Can Edit",
      task.Owner_Can_Edit
    );
    await this.selector.selectFromDropdownByLabel(
      "Assignees Can Edit",
      task.Assignees_Can_Edit
    );
    await this.button("Save").click();
  }
}
