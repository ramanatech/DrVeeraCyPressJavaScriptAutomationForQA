Cypress.Commands.add('login', (email, password) => {
  cy.get('#email').clear().type(email)
  cy.get('#password').clear().type(password)
  cy.get('#login-btn').click()
})

Cypress.Commands.add('logout', () => {
  cy.get('[data-testid="logout-btn"]').click()
})
