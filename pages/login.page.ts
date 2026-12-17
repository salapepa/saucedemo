import { expect } from "@playwright/test";
import { Step } from "../decorators/step.decorator";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  private readonly username = this.page.getByTestId("username");
  private readonly password = this.page.getByTestId("password");
  private readonly loginButton = this.page.getByTestId("login-button");
  private readonly error = this.page.getByTestId("error");

  @Step("Open the login page")
  async open() {
    await this.page.goto("/");
  }

  @Step("Log in as \"{0}\"")
  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  @Step("Verify login is rejected with the error \"{0}\"")
  async verifyRejected(error: string) {
    await expect(this.error).toContainText(error);
    await expect(this.page).toHaveURL("/");
  }
}
