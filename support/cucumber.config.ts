import { setDefaultTimeout, AfterAll, BeforeAll } from "@cucumber/cucumber";
import { Builder, WebDriver } from "selenium-webdriver";

let driver: WebDriver;

BeforeAll(async function () {
  driver = await new Builder().forBrowser("chrome").build();
});

AfterAll(async function () {
  if (driver) await driver.quit();
});

setDefaultTimeout(60 * 1000);

export { driver };