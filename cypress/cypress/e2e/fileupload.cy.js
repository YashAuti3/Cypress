describe('File Upload & Download', () => {

  it('File Upload Test', () => {
    cy.visit('/')
    cy.get('[name="myfile"]').attachFile('l.png')
  })

  it('File Download Test', () => {
    cy.downloadFile(
      'https://picsum.photos/200/300.jpg',
      'cypress/downloads',
      'example.jpg'
    )

    cy.readFile('cypress/downloads/example.jpg').should('exist')
  })

})
