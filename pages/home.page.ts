import { WebDriver, By, until } from "selenium-webdriver";

export class HomePage {
    private driver: WebDriver;
    constructor(driver: WebDriver) {
        this.driver = driver;
    }

    private loginButton = By.xpath("//span[contains(text(),'تسجيل الدخول')]")

    async open() {
        await this.driver.get("https://cfpfrontend.azm-dev.com/#/");
    }

    async clickLoginButton() {
        await this.driver.wait(until.elementLocated(this.loginButton), 10000);
        await this.driver.findElement(this.loginButton).click();
    }
}