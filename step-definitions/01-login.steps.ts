import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { expect } from "chai";
// import { driver } from "../support/cucumber.config.js";
import { By, WebDriver, until } from "selenium-webdriver";
import { getDriver } from "../support/world.js";
import { LoginPage } from "../pages/login.page.js"; //Even though the actual file is .ts, when using ts-node/esm, Node requires the .js extension in imports (it resolves TypeScript files behind the scenes).
import { HomePage } from "../pages/home.page.js"; //Even though the actual file is .ts, when using ts-node/esm, Node requires the .js extension in imports (it resolves TypeScript files behind the scenes).

let driver: WebDriver;
let homePage: HomePage;
let loginPage: LoginPage;
setDefaultTimeout(60 * 3000);

// const loginPage = new LoginPage(driver);
// const homePage = new HomePage(driver);

Given("I am on the Home page", async function () {
    driver = await getDriver();
    homePage = new HomePage(driver);
    loginPage = new LoginPage(driver);
    // const homePage = new HomePage(this.driver);
    await homePage.open();
});

When("I click the login button", async function () {
    // const homePage = new HomePage(this.driver);
    await homePage.clickLoginButton();
});

When("I enter valid username and password", async function () {
    // const loginPage = new LoginPage(this.driver);
    await loginPage.login("v.e.gr.e.y.es9@gmail.com", "Test@123");
});

Then("I should see the dashboard page", async function () {
    // const title = await driver.getTitle();
    // expect(title).to.contain("Dashboard");

    const profileButton = await driver.wait(until.elementLocated(By.id("dropdown-menu")), 10000);
    expect(profileButton).to.exist;
});
