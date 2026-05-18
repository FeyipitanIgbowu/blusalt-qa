Feature: User Login

  Background:
    Given I am on the login page

  Scenario: Successful login with valid credentials
    When I enter email "feyipitan.test@gmail.com"
    And I enter password "Test@1234"
    And I click the login button
    Then I should be logged in successfully

  Scenario: Login with invalid credentials
    When I enter email "invalid@email.com"
    And I enter password "wrongpassword"
    And I click the login button
    Then I should see a login error message

  Scenario: Login with empty fields
    When I click the login button
    Then I should see validation errors on login
