describe('Network Error Handling', () => {
    beforeEach(() => {
        cy.visit('/articles');
        cy.waitForPageLoad();
    });

    it('should handle 404 error when article not found', () => {
        // Navigate to a non-existent article
        cy.visit('/articles/999999', { failOnStatusCode: false });

        // Should show error message
        cy.get('[data-testid="error-message"]').should('be.visible');
        cy.get('[data-testid="error-message"]').should('contain', 'Article not found');

        // Should have retry button
        cy.get('[data-testid="retry-button"]').should('be.visible');
    });

    it('should handle network timeout during article creation', () => {
        // Intercept and delay the API call to simulate timeout
        cy.intercept('POST', '**/articles', {
            delay: 30000, // 30 second delay to trigger timeout
            statusCode: 408,
            body: { error: 'Request timeout' }
        }).as('createArticleTimeout');

        // Navigate to create article
        cy.visit('/articles/new');
        cy.waitForPageLoad();

        // Fill form with valid data
        cy.get('[data-testid="title-input"]').type('Test Article');
        cy.get('[data-testid="content-textarea"]').type('This is a test article with enough content to be valid.');
        cy.get('[data-testid="category-select"]').select('technology');
        cy.get('[data-testid="author-input"]').type('Test Author');

        // Submit form
        cy.get('[data-testid="submit-button"]').click();

        // Should show loading state
        cy.get('[data-testid="submit-button"]').should('be.disabled');
        cy.get('[data-testid="submit-button"]').should('contain', 'Creating...');

        // Wait for timeout response
        cy.wait('@createArticleTimeout');

        // Should show error notification
        cy.get('[data-testid="notification"]').should('be.visible');
        cy.get('[data-testid="notification"]').should('contain', 'timeout');

        // Form should be re-enabled
        cy.get('[data-testid="submit-button"]').should('not.be.disabled');
    });

    it('should handle 500 server error during article fetch', () => {
        // Intercept articles API to return 500 error
        cy.intercept('GET', '**/articles*', {
            statusCode: 500,
            body: { error: 'Internal server error' }
        }).as('getArticlesError');

        // Visit articles page
        cy.visit('/articles');

        // Wait for error response
        cy.wait('@getArticlesError');

        // Should show error message
        cy.get('[data-testid="error-message"]').should('be.visible');
        cy.get('[data-testid="error-message"]').should('contain', 'Failed to load articles');

        // Should have retry button
        cy.get('[data-testid="retry-button"]').should('be.visible');

        // Test retry functionality
        cy.intercept('GET', '**/articles*', { fixture: 'articles.json' }).as('getArticlesRetry');

        cy.get('[data-testid="retry-button"]').click();
        cy.wait('@getArticlesRetry');

        // Should show articles after retry
        cy.get('[data-testid="articles-grid"]').should('be.visible');
        cy.get('[data-testid="article-card"]').should('have.length.greaterThan', 0);
    });

    it('should handle network disconnection gracefully', () => {
        // Simulate network disconnection
        cy.intercept('GET', '**/articles*', { forceNetworkError: true }).as('networkError');

        // Try to navigate to articles
        cy.visit('/articles');

        // Wait for network error
        cy.wait('@networkError');

        // Should show appropriate error message
        cy.get('[data-testid="error-message"]').should('be.visible');
        cy.get('[data-testid="error-message"]').should('contain', 'network');

        // Should provide retry option
        cy.get('[data-testid="retry-button"]').should('be.visible');
    });

    it('should handle malformed JSON response', () => {
        // Intercept with malformed JSON
        cy.intercept('GET', '**/articles*', {
            statusCode: 200,
            body: 'invalid json response'
        }).as('malformedResponse');

        cy.visit('/articles');
        cy.wait('@malformedResponse');

        // Should handle parsing error gracefully
        cy.get('[data-testid="error-message"]').should('be.visible');
        cy.get('[data-testid="retry-button"]').should('be.visible');
    });

    it('should handle rate limiting (429 error)', () => {
        // Simulate rate limiting
        cy.intercept('POST', '**/articles', {
            statusCode: 429,
            body: { error: 'Too many requests' }
        }).as('rateLimited');

        cy.visit('/articles/new');
        cy.waitForPageLoad();

        // Fill and submit form
        cy.get('[data-testid="title-input"]').type('Rate Limited Test');
        cy.get('[data-testid="content-textarea"]').type('Testing rate limiting behavior.');
        cy.get('[data-testid="category-select"]').select('technology');
        cy.get('[data-testid="author-input"]').type('Test Author');

        cy.get('[data-testid="submit-button"]').click();
        cy.wait('@rateLimited');

        // Should show rate limiting message
        cy.get('[data-testid="notification"]').should('be.visible');
        cy.get('[data-testid="notification"]').should('contain', 'Too many requests');
    });

    it('should handle concurrent modification (409 conflict)', () => {
        // First, navigate to an article detail page
        cy.get('[data-testid="article-card"]').first().click();
        cy.waitForPageLoad();

        // Navigate to edit
        cy.get('[data-testid="edit-article-button"]').click();
        cy.get('[data-testid="article-form"]').should('be.visible');

        // Simulate conflict during update
        cy.intercept('PUT', '**/articles/*', {
            statusCode: 409,
            body: { error: 'Article was modified by another user' }
        }).as('conflictError');

        // Make changes and submit
        cy.get('[data-testid="title-input"]').clear().type('Modified Title');
        cy.get('[data-testid="submit-button"]').click();

        cy.wait('@conflictError');

        // Should show conflict error
        cy.get('[data-testid="notification"]').should('be.visible');
        cy.get('[data-testid="notification"]').should('contain', 'modified by another user');
    });
});