Feature: My Account

  Background:
    Given I am logged in as a customer

  Scenario: View account dashboard
    When I navigate to my account
    Then I should see my account dashboard

  Scenario: View order history
    When I navigate to order history
    Then I should see the order history page

  Scenario: Navigate to address book
    When I navigate to address book
    Then I should see the address book page
