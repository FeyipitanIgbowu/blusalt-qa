import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import CartPage from "../../pages/CartPage";

Given("I am on the home page", () => {
  cy.visit('/');
});

Given("I am on the cart page", () => {
  CartPage.visit();
});

When("I search for {string}", (term) => {
  cy.get('#search').type(term);
  cy.get('button[title="Search"]').click();
});

When("I add the first product to the cart", () => {
  cy.get('.product-item').first().within(() => {
    cy.get('button.tocart').click();
  });
  cy.wait(2000);
});

When("I visit the cart page", () => {
  CartPage.visit();
});

Then("the cart count should increase", () => {
  cy.get('.counter-number').should("be.visible");
});

Then("I should see the cart page", () => {
  cy.url().should("include", "/checkout/cart");
});

Then("I should be able to remove an item from the cart", () => {
  CartPage.getCartItems().should("have.length.greaterThan", 0);
  CartPage.removeItem();
  cy.wait(2000);
});

Then("I should see the proceed to checkout button", () => {
  cy.get('.action.primary.checkout').should("be.visible");
});
