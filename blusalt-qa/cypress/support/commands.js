Cypress.Commands.add('login', (email, password) => {
  cy.visit('/customer/account/login/');
  cy.get('#email').clear().type(email);
  cy.get('#pass').clear().type(password);
  cy.get('#send2').click();
});

Cypress.Commands.add('logout', () => {
  cy.visit('/customer/account/logout/');
});
