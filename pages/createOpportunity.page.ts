import { WebDriver, By, until } from "selenium-webdriver";

const mosqueName = "جامع الراجحي";

export class CreateOpportunityPage {
    // Implementation of CreateOpportunityPage methods and properties would go here

    private driver: WebDriver;
    constructor(driver: WebDriver) {
        this.driver = driver;
    }

    private ourServicesButton = By.xpath("//a[contains(text(),'خدماتنا')]");
    private searchOnMapButton = By.xpath("//button//span[contains(text(),'البحث على الخريطة')]");
    private searchBarField = By.xpath("//input[@placeholder='يبحث...']");
    private mosqueNameField = By.xpath(`//div//ul//li[text()=' ${mosqueName} ']`);
    private pinButton = By.xpath(`//div[@title='${mosqueName}']`);
    private createNewOpportunityButton = By.xpath("//button[.='خلق فرصة جديدة']");
    private attachmentInputField = By.xpath("//input[@id='opportunityDetailInputAttachments']");
    private nextButton = By.xpath("//button[contains(text(),'التالي')]");
    private serviceTypeDropdown = By.xpath("//div//span[contains(text(),'حدد نوع الخدمة')]");
    private subTypeDropdown = By.xpath("//div//span[contains(text(),'حدد نوع الفرعي')]");

    async goToOpportunityForm() {
        // Navigate to the opportunity form page
        await this.driver.wait(until.elementLocated(this.ourServicesButton), 10000);
        await this.driver.findElement(this.ourServicesButton).click();

        await this.driver.wait(until.elementLocated(this.searchOnMapButton), 10000);
        await this.driver.findElement(this.searchOnMapButton).click();

        await this.driver.wait(until.elementLocated(this.searchBarField), 10000);
        await this.driver.findElement(this.searchBarField).click()
        await this.driver.sleep(3000);
        await this.driver.findElement(this.searchBarField).sendKeys(mosqueName);

        await this.driver.wait(until.elementLocated(this.mosqueNameField), 10000);
        await this.driver.findElement(this.mosqueNameField).click();

        await this.driver.wait(until.elementLocated(this.pinButton), 10000);
        await this.driver.findElement(this.pinButton).click();

        await this.driver.wait(until.elementLocated(this.createNewOpportunityButton), 10000);
        await this.driver.findElement(this.createNewOpportunityButton).click();

    }

    async fillOpportunityForm() {
        // Fill in the opportunity form with the provided data
        const filePath = "/home/umair/mehrab-automation/mehrab-automation/attachments/image (29).png";
        
        // Find the file input element (usually hidden)
        await this.driver.wait(until.elementLocated(this.attachmentInputField), 10000);
        const fileInput = await this.driver.findElement(this.attachmentInputField);
        
        // Upload the file directly to the input element
        await fileInput.sendKeys(filePath);

        // move to step 2 by clicking Next button
        await this.driver.wait(until.elementLocated(this.nextButton), 10000);
        await this.driver.findElement(this.nextButton).click();
        // Select service type from dropdown
        await this.driver.wait(until.elementLocated(this.serviceTypeDropdown), 10000);
        await this.driver.findElement(this.serviceTypeDropdown).click();

        // select first option
        const serviceOptionLocator = By.xpath("//ul[@class='lazyContainer']//li[1]");
        await this.driver.wait(until.elementLocated(serviceOptionLocator), 10000);
        await this.driver.findElement(serviceOptionLocator).click();

        // click on sub type dropdown
        await this.driver.wait(until.elementLocated(this.subTypeDropdown), 10000);
        await this.driver.findElement(this.subTypeDropdown).click();

        // select first option
        const subTypeOptionLocator = By.xpath("//ul[@class='lazyContainer']//li[1]");
        await this.driver.wait(until.elementLocated(subTypeOptionLocator), 10000);
        await this.driver.findElement(subTypeOptionLocator).click();

    }

    async submitForm() {
        // Submit the opportunity form
    }
}