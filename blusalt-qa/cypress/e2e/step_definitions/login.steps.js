import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../pages/LoginPage";

Given("I am on the login page", () => {
  LoginPage.visit();
});

When("I enter email {string}", (email) => {
  LoginPage.fillEmail(email);
});

When("I enter password {string}", (password) => {
  LoginPage.fillPassword(password);
});

When("I click the login button", () => {
  LoginPage.submit();
});

Then("I should be logged in successfully", () => {
  cy.url().should("include", "/customer/account");
});

Then("I should see a login error message", () => {
  LoginPage.getErrorMessage().should("be.visible");
});

Then("I should see validation errors on login", () => {
  cy.get('.mage-error').should("be.visible");
});
