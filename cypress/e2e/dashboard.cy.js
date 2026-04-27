import dashboardPage from '../pages/DashboardPage.js'
import loginPage from '../pages/LoginPage.js'

const VALID_EMAIL = 'admin@example.com'
const VALID_PASSWORD = 'Password123!'

describe('Dashboard Page Tests', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('Access Control', () => {
    it('should redirect to /login when not authenticated', () => {
      dashboardPage.visit()
      cy.url().should('include', '/login')
    })

    it('should allow access when authenticated', () => {
      loginPage.visit()
      loginPage.login(VALID_EMAIL, VALID_PASSWORD)
      cy.url().should('include', '/dashboard')
      dashboardPage.getWelcomeMessage().should('be.visible')
    })
  })

  describe('Dashboard UI', () => {
    beforeEach(() => {
      loginPage.visit()
      loginPage.login(VALID_EMAIL, VALID_PASSWORD)
      cy.url().should('include', '/dashboard')
    })

    it('should display the welcome message with user name', () => {
      dashboardPage.getWelcomeMessage()
        .should('be.visible')
        .and('contain', 'Welcome back')
        .and('contain', 'Admin')
    })

    it('should display the logout button', () => {
      dashboardPage.getLogoutButton().should('be.visible')
    })

    it('should show stats cards on the dashboard', () => {
      cy.contains('Reports').should('be.visible')
      cy.contains('Users').should('be.visible')
      cy.contains('Tasks').should('be.visible')
    })
  })

  describe('Logout Functionality', () => {
    beforeEach(() => {
      loginPage.visit()
      loginPage.login(VALID_EMAIL, VALID_PASSWORD)
      cy.url().should('include', '/dashboard')
    })

    it('should logout and redirect to /login', () => {
      dashboardPage.logout()
      cy.url().should('include', '/login')
    })

    it('should clear auth token on logout', () => {
      dashboardPage.logout()
      cy.window().then(win => {
        expect(win.localStorage.getItem('auth_token')).to.be.null
      })
    })

    it('should prevent access to dashboard after logout', () => {
      dashboardPage.logout()
      cy.visit('/dashboard')
      cy.url().should('include', '/login')
    })
  })
})
