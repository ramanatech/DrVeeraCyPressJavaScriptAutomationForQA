class LoginPage {
  visit() {
    cy.visit('/login')
  }

  getEmailInput() {
    return cy.get('#email')
  }

  getPasswordInput() {
    return cy.get('#password')
  }

  getLoginButton() {
    return cy.get('#login-btn')
  }

  getEmailError() {
    return cy.get('[data-testid="email-error"]')
  }

  getPasswordError() {
    return cy.get('[data-testid="password-error"]')
  }

  getGeneralError() {
    return cy.get('[data-testid="general-error"]')
  }

  fillEmail(email) {
    this.getEmailInput().clear().type(email)
  }

  fillPassword(password) {
    this.getPasswordInput().clear().type(password)
  }

  submit() {
    this.getLoginButton().click()
  }

  login(email, password) {
    this.fillEmail(email)
    this.fillPassword(password)
    this.submit()
  }
}

export default new LoginPage()
