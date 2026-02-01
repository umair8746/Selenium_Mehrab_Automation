Feature: Create Opportunity Functionality

    Scenario: Worshiper creates the Opportunity for the mosque
        Given I am on the Home page after LoggedIn
        When I click on Create New Opportunity button
        Then I should be navigated to the Opportunity Request Form page
        Then I fill the Opportunity Request Form
