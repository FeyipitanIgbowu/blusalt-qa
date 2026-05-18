class CartPage {
  visit() {
    cy.visit('/checkout/cart/');
  }

  addProductToCart(searchTerm) {
    cy.visit('/');
    cy.get('#search').type(searchTerm);
    cy.get('button[title="Search"]').click();
    cy.get('.product-item').first().within(() => {
      cy.get('button.tocart').click();
    });
  }

  getCartCount() {
    return cy.get('.counter-number');
  }

  proceedToCheckout() {
    cy.get('.action.primary.checkout').first().click();
  }

  getCartItems() {
    return cy.get('.cart.item');
  }

  removeItem() {
    cy.get('.action.action-delete').first().click();
  }

  getEmptyCartMessage() {
    return cy.get('.cart-empty');
  }

  getCartTotal() {
    return cy.get('.grand.totals .price');
  }
}

export default new CartPage();
