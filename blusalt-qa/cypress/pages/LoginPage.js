class LoginPage {
  visit() {
    cy.visit('/customer/account/login/');
  }

  fillEmail(email) {
    cy.get('#email').clear().type(email);
  }

  fillPassword(password) {
    cy.get('#pass').clear().type(password);
  }

  submit() {
    cy.get('#send2').click();
  }

  getSuccessMessage() {
    return cy.get('.message-success, .logged-in');
  }

  getErrorMessage() {
    return cy.get('.message-error');
  }

  getWelcomeMessage() {
    return cy.get('.logged-in, .customer-welcome');
  }
}

export default new LoginPage();
