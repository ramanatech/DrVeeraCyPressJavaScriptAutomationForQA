import loginPage from '../pages/LoginPage.js'
import dashboardPage from '../pages/DashboardPage.js'

const VALID_EMAIL = 'admin@example.com'
const VALID_PASSWORD = 'Password123!'

describe('Login Page - Complete Test Suite', () => {
  beforeEach(() => {
    localStorage.clear()
    loginPage.visit()
  })

  // ─── UI Tests ───────────────────────────────────────────────────────────────
  describe('UI Tests', () => {
    it('should load the login page with correct title/heading', () => {
      cy.contains('h1', 'Welcome Back').should('be.visible')
    })

    it('should display all form elements', () => {
      loginPage.getEmailInput().should('be.visible')
      loginPage.getPasswordInput().should('be.visible')
      loginPage.getLoginButton().should('be.visible')
    })

    it('should have email and password inputs', () => {
      loginPage.getEmailInput().should('exist')
      loginPage.getPasswordInput().should('exist')
    })

    it('should have login button visible and enabled', () => {
      loginPage.getLoginButton()
        .should('be.visible')
        .and('not.be.disabled')
        .and('contain.text', 'Login')
    })
  })

  // ─── Validation Tests ────────────────────────────────────────────────────────
  describe('Validation Tests', () => {
    it('should show email error when email field is empty on submit', () => {
      loginPage.getPasswordInput().type(VALID_PASSWORD)
      loginPage.submit()
      loginPage.getEmailError().should('be.visible').and('contain', 'Email is required')
    })

    it('should show password error when password field is empty on submit', () => {
      loginPage.getEmailInput().type(VALID_EMAIL)
      loginPage.submit()
      loginPage.getPasswordError().should('be.visible').and('contain', 'Password is required')
    })

    it('should show error for invalid email format', () => {
      loginPage.fillEmail('not-a-valid-email')
      loginPage.getEmailInput().blur()
      loginPage.getEmailError().should('be.visible').and('contain', 'valid email')
    })

    it('should show errors for both fields when form is submitted empty', () => {
      loginPage.submit()
      loginPage.getEmailError().should('be.visible')
      loginPage.getPasswordError().should('be.visible')
    })
  })

  // ─── Authentication Tests ────────────────────────────────────────────────────
  describe('Authentication Tests', () => {
    it('should successfully login with valid credentials and redirect to /dashboard', () => {
      loginPage.login(VALID_EMAIL, VALID_PASSWORD)
      cy.url().should('include', '/dashboard', { timeout: 5000 })
    })

    it('should show general error for invalid email credential', () => {
      loginPage.login('wrong@example.com', VALID_PASSWORD)
      loginPage.getGeneralError().should('be.visible').and('contain', 'Invalid email or password')
    })

    it('should show general error for invalid password', () => {
      loginPage.login(VALID_EMAIL, 'wrongpassword')
      loginPage.getGeneralError().should('be.visible').and('contain', 'Invalid email or password')
    })

    it('should show error for completely wrong credentials', () => {
      loginPage.login('bad@bad.com', 'badpassword')
      loginPage.getGeneralError().should('be.visible')
    })

    it('should show loading state on button during login', () => {
      loginPage.fillEmail(VALID_EMAIL)
      loginPage.fillPassword(VALID_PASSWORD)
      loginPage.getLoginButton().click()
      loginPage.getLoginButton().should('be.disabled')
    })
  })

  // ─── Dashboard Tests (from Login context) ────────────────────────────────────
  describe('Dashboard Tests', () => {
    it('should display welcome message after successful login', () => {
      loginPage.login(VALID_EMAIL, VALID_PASSWORD)
      dashboardPage.getWelcomeMessage().should('be.visible').and('contain', 'Welcome back')
    })

    it('should logout and navigate back to /login', () => {
      loginPage.login(VALID_EMAIL, VALID_PASSWORD)
      cy.url().should('include', '/dashboard')
      dashboardPage.logout()
      cy.url().should('include', '/login')
    })

    it('should redirect unauthenticated user from /dashboard to /login', () => {
      cy.visit('/dashboard')
      cy.url().should('include', '/login')
    })
  })

  // ─── Accessibility Tests ─────────────────────────────────────────────────────
  describe('Accessibility Tests', () => {
    it('should have labels associated with form inputs', () => {
      cy.get('label[for="email"]').should('exist')
      cy.get('label[for="password"]').should('exist')
    })

    it('should have correct type attributes on inputs', () => {
      loginPage.getEmailInput().should('have.attr', 'type', 'email')
      loginPage.getPasswordInput().should('have.attr', 'type', 'password')
    })
  })

  // ─── Custom Command Tests ─────────────────────────────────────────────────────
  describe('Custom Command Tests', () => {
    it('should login using cy.login() custom command', () => {
      cy.login(VALID_EMAIL, VALID_PASSWORD)
      cy.url().should('include', '/dashboard')
    })

    it('should logout using cy.logout() custom command', () => {
      cy.login(VALID_EMAIL, VALID_PASSWORD)
      cy.url().should('include', '/dashboard')
      cy.logout()
      cy.url().should('include', '/login')
    })
  })
})
