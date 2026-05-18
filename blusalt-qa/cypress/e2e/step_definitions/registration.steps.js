import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import RegistrationPage from "../../pages/RegistrationPage";

Given("I am on the registration page", () => {
  RegistrationPage.visit();
});

When("I fill in my first name {string}", (name) => {
  RegistrationPage.fillFirstName(name);
});

When("I fill in my last name {string}", (name) => {
  RegistrationPage.fillLastName(name);
});

When("I fill in my email {string}", (email) => {
  RegistrationPage.fillEmail(email);
});

When("I fill in my password {string}", (password) => {
  RegistrationPage.fillPassword(password);
});

When("I confirm my password {string}", (password) => {
  RegistrationPage.fillConfirmPassword(password);
});

When("I submit the registration form", () => {
  RegistrationPage.submit();
});

Then("I should see a success message", () => {
  RegistrationPage.getSuccessMessage().should("be.visible");
});

Then("I should see a password mismatch error", () => {
  cy.get('#password-confirmation-error, .mage-error').should("be.visible");
});

Then("I should see validation errors", () => {
  cy.get('.mage-error').should("be.visible");
});
