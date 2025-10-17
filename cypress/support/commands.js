// ***********************************************
// Custom commands for Cypress tests
// ***********************************************

// Custom command to select elements by data-cy attribute
Cypress.Commands.add('dataCy', (value) => {
    return cy.get(`[data-cy=${value}]`);
});

// Custom command to wait for page load
Cypress.Commands.add('waitForPageLoad', () => {
    cy.get('[data-testid="loading-spinner"]', { timeout: 1000 }).should('not.exist');
    cy.get('body').should('be.visible');
});

// Custom command for login (if needed in the future)
Cypress.Commands.add('login', () => {
    cy.log('Login command - to be implemented when auth is added');
});