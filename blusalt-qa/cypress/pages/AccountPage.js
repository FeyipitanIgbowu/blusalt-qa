class AccountPage {
  visit() {
    cy.visit('/customer/account/');
  }

  getAccountTitle() {
    return cy.get('.page-title');
  }

  goToEditProfile() {
    cy.visit('/customer/account/edit/');
  }

  updateFirstName(name) {
    cy.get('#firstname').clear().type(name);
  }

  updateLastName(name) {
    cy.get('#lastname').clear().type(name);
  }

  saveChanges() {
    cy.get('button[title="Save"]').click();
  }

  getSuccessMessage() {
    return cy.get('.message-success');
  }

  goToOrderHistory() {
    cy.visit('/sales/order/history/');
  }

  getOrderHistoryTitle() {
    return cy.get('.page-title');
  }

  goToAddressBook() {
    cy.visit('/customer/address/');
  }
}

export default new AccountPage();
