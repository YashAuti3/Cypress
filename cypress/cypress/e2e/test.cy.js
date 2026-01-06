
// it('Google Search', () => {
//   cy.visit('https://www.google.com')
//   cy.get('textarea[name="q"]').type('yash auti{enter}')
//   // wait added here
//   cy.contains('Videos', { timeout: 10000 }).click()
// })

it('cypress',()=>{
    cy.visit('https://example.cypress.io')
    cy.contains('get').click()
    cy.get('#query-btn').should('contain','Button')
    .should('have.class','query-btn')
    .should('be.visible')
    .should('be.enabled')
    cy.wait

    assert.equal(5,5, 'NOT EQUAL')

})