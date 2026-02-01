Feature: Login Functionality

  Scenario: User logs in with valid credentials
    Given I am on the Home page
    When I click the login button
    When I enter valid username and password
    Then I should see the dashboard page
