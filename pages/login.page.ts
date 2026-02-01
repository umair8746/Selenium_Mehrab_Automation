import { By, WebDriver } from "selenium-webdriver";

export class LoginPage {
  constructor(private driver: WebDriver) {}

  private username = By.id("Email");
  private password = By.id("Password");
  private loginBtn = By.xpath("//button[contains(text(),'تسجيل الدخول')]");
  
  async login(user: string, pass: string) {
    await this.driver.findElement(this.username).sendKeys(user);
    await this.driver.findElement(this.password).sendKeys(pass);
    await this.driver.findElement(this.loginBtn).click();
  }
}
