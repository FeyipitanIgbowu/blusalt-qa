Feature: Shopping Cart and Checkout

  Scenario: Add a product to the cart
    Given I am on the home page
    When I search for "shirt"
    And I add the first product to the cart
    Then the cart count should increase

  Scenario: View cart contents
    Given I am on the cart page
    Then I should see the cart page

  Scenario: Remove item from cart
    Given I am on the home page
    When I search for "shirt"
    And I add the first product to the cart
    And I visit the cart page
    Then I should be able to remove an item from the cart

  Scenario: Proceed to checkout from cart
    Given I am on the home page
    When I search for "shirt"
    And I add the first product to the cart
    And I visit the cart page
    Then I should see the proceed to checkout button
