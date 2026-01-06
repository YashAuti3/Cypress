import { LoginPage } from "./login_page"

const login_page = new LoginPage()

it.skip('Login_Test1',()=>{

    cy.visit('https://opensource-demo.orangehrmlive.com/')

    login_page.enterUsername()
    login_page.enterPassword()
    login_page.clickLogin()

    cy.get('.oxd-userdropdown-name').click()
    // cy.get('[name="username"]').type('Admin')
    // cy.get('[name="password"]').type('admin123')
    // cy.get('.oxd-button').click()

})


it('Login_Test2',()=>{

    cy.visit('https://opensource-demo.orangehrmlive.com/')

    login_page.enterUsername()
    login_page.enterPassword()
    login_page.clickLogin()
})