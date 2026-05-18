import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import AccountPage from "../../pages/AccountPage";

Given("I am logged in as a customer", () => {
  cy.login("feyipitan.test@gmail.com", "Test@1234");
});

When("I navigate to my account", () => {
  AccountPage.visit();
});

When("I navigate to order history", () => {
  AccountPage.goToOrderHistory();
});

When("I navigate to address book", () => {
  AccountPage.goToAddressBook();
});

Then("I should see my account dashboard", () => {
  cy.url().should("include", "/customer/account");
  AccountPage.getAccountTitle().should("be.visible");
});

Then("I should see the order history page", () => {
  cy.url().should("include", "/sales/order/history");
});

Then("I should see the address book page", () => {
  cy.url().should("include", "/customer/address");
});
