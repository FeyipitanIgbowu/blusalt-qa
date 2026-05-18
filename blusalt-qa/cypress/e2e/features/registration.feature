Feature: User Registration

  Background:
    Given I am on the registration page

  Scenario: Successful registration with valid details
    When I fill in my first name "Test"
    And I fill in my last name "User"
    And I fill in my email "testuser123@mailinator.com"
    And I fill in my password "Test@1234"
    And I confirm my password "Test@1234"
    And I submit the registration form
    Then I should see a success message

  Scenario: Registration with mismatched passwords
    When I fill in my first name "Test"
    And I fill in my last name "User"
    And I fill in my email "testuser456@mailinator.com"
    And I fill in my password "Test@1234"
    And I confirm my password "Wrong@1234"
    And I submit the registration form
    Then I should see a password mismatch error

  Scenario: Registration with empty fields
    When I submit the registration form
    Then I should see validation errors
