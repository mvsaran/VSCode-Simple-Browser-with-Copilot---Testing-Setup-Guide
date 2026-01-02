describe('Flipkart Search', () => {
  it('should search for Mobiles', () => {
    cy.visit('https://flipkart.com');
    // Close login popup if present
    cy.get('body').then($body => {
      if ($body.find('button._2KpZ6l._2doB4z').length) {
        cy.get('button._2KpZ6l._2doB4z').click();
      }
    });
    // Type "Mobiles" in the search box
    cy.get('input[title="Search for Products, Brands and More"]').type('Mobiles');
    // Click the search button
    cy.get('button[type="submit"]').click();
  });
});