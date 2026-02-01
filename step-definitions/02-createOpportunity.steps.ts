import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { expect } from "chai";
import { By, WebDriver, until } from "selenium-webdriver";
import { getDriver } from "../support/world.js";
import { HomePage } from "../pages/home.page.js"; //Even though the actual file is .ts, when using ts-node/esm, Node requires the .js extension in imports (it resolves TypeScript files behind the scenes).
import { CreateOpportunityPage } from "../pages/createOpportunity.page.js"; //Even though the actual file is .ts, when using ts-node/esm, Node requires the .js extension in imports (it resolves TypeScript files behind the scenes).
import test from "node:test";

let driver: WebDriver;
let homePage: HomePage;
let createOpportunityPage: CreateOpportunityPage;

Given("I am on the Home page after LoggedIn", async function () {
    driver = await getDriver();
    homePage = new HomePage(driver);
    createOpportunityPage = new CreateOpportunityPage(driver);
    await homePage.open();
});

When("I click on Create New Opportunity button", async function () {
    await createOpportunityPage.goToOpportunityForm();
});

Then("I should be navigated to the Opportunity Request Form page", async function () {
    const formTitleLocator = await driver.wait(until.elementLocated(By.xpath("//h2[contains(text(),'طلب فرصة')]")), 10000);
    expect(formTitleLocator).to.exist;
});

Then("I fill the Opportunity Request Form", async function () {
    await createOpportunityPage.fillOpportunityForm();
});