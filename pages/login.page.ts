import { Step } from "../decorators/step.decorator";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  readonly error = this.page.getByTestId("error");
  private readonly username = this.page.getByTestId("username");
  private readonly password = this.page.getByTestId("password");
  private readonly loginButton = this.page.getByTestId("login-button");

  @Step("Open the login page")
  async open() {
    await this.page.goto("/");
  }

  // The password is left out of the step title, so it does not appear in the report steps
  @Step("Log in as \"{0}\"")
  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
