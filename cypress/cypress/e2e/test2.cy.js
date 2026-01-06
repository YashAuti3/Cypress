
// before(function(){
// cy.fixture('example.json').as('test_data')
// })


// it('Read file using fixture',function(){
//     cy.fixture('example.json').then((data)=>{
//         cy.log(data.name)
//         cy.log(data.email)    
         
//     })
// cy.log(this.test_data.name)
// })



// it('readfile',()=>{
//     cy.readFile('./cypress/fixtures/example.json').then((data)=>{
//         cy.log(data.name)
//     })
// })



it('write file ',()=>{
    
    cy.writeFile('sample.txt',"who are you\n")    
    // cy.writeFile('sample.txt','who am i') //overwrite file 

    // hence solution for overwrite
     cy.writeFile('sample.txt','who am i',{flag:'a+'}) 
})