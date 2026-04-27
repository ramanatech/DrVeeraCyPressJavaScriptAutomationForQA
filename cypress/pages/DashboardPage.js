class DashboardPage {
  visit() {
    cy.visit('/dashboard')
  }

  getWelcomeMessage() {
    return cy.get('[data-testid="welcome-msg"]')
  }

  getLogoutButton() {
    return cy.get('[data-testid="logout-btn"]')
  }

  logout() {
    this.getLogoutButton().click()
  }

  verifyOnDashboard() {
    cy.url().should('include', '/dashboard')
    this.getWelcomeMessage().should('be.visible')
  }
}

export default new DashboardPage()
