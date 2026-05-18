class RegistrationPage {
  visit() {
    cy.visit('/customer/account/create/');
  }

  fillFirstName(name) {
    cy.get('#firstname').clear().type(name);
  }

  fillLastName(name) {
    cy.get('#lastname').clear().type(name);
  }

  fillEmail(email) {
    cy.get('#email_address').clear().type(email);
  }

  fillPassword(password) {
    cy.get('#password').clear().type(password);
  }

  fillConfirmPassword(password) {
    cy.get('#password-confirmation').clear().type(password);
  }

  submit() {
    cy.get('button[title="Create an Account"]').click();
  }

  getSuccessMessage() {
    return cy.get('.message-success');
  }

  getErrorMessage() {
    return cy.get('.message-error, .mage-error');
  }
}

export default new RegistrationPage();
