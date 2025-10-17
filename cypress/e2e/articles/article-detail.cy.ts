describe('Article Detail Page', () => {
    beforeEach(() => {
        // Visit articles list first to get a valid article ID
        cy.visit('/articles');
        cy.waitForPageLoad();

        // Click on first article to navigate to detail page
        cy.get('[data-testid="article-card"]').first().click();
        cy.waitForPageLoad();
    });

    it('should display article details', () => {
        cy.get('[data-testid="article-detail"]').should('be.visible');

        // Check all required elements are present
        cy.get('[data-testid="article-title"]').should('be.visible');
        cy.get('[data-testid="article-author"]').should('be.visible');
        cy.get('[data-testid="article-content"]').should('be.visible');
        cy.get('[data-testid="article-category"]').should('be.visible');
        cy.get('[data-testid="article-tags"]').should('be.visible');
        cy.get('[data-testid="current-star-rating"]').should('be.visible');
        cy.get('[data-testid="user-star-rating"]').should('be.visible');
    });

    it('should display breadcrumb navigation', () => {
        cy.get('[data-testid="breadcrumb"]').should('be.visible');
        cy.get('[data-testid="breadcrumb"]').within(() => {
            cy.contains('Articles').should('be.visible');
            cy.get('[data-testid="breadcrumb-current"]').should('be.visible');
        });
    });

    it('should allow rating an article', () => {
        // Click on a star to rate
        cy.get('[data-testid="user-star-rating"]').within(() => {
            cy.get('[data-testid="star-4"]').click();
        });

        // Should show success notification
        cy.get('[data-testid="notification"]').should('be.visible');
        cy.get('[data-testid="notification"]').should('contain', 'Rating submitted successfully');

        // Rating should be updated
        cy.get('[data-testid="user-star-rating"]').within(() => {
            cy.get('[data-testid="star-4"]').should('have.class', 'filled');
        });
    });

    it('should allow toggling favorite status', () => {
        // Click favorite button
        cy.get('[data-testid="favorite-button"]').click();

        // Should show notification
        cy.get('[data-testid="notification"]').should('be.visible');

        // Button state should change
        cy.get('[data-testid="favorite-button"]').should('have.class', 'favorited');

        // Click again to unfavorite
        cy.get('[data-testid="favorite-button"]').click();
        cy.get('[data-testid="favorite-button"]').should('not.have.class', 'favorited');
    });

    it('should navigate to edit page when edit button is clicked', () => {
        cy.get('[data-testid="edit-article-button"]').click();

        // Should navigate to edit page
        cy.url().should('match', /\/articles\/\d+\/edit$/);
        cy.get('[data-testid="article-form"]').should('be.visible');
    });

    it('should delete article with confirmation', () => {
        // Mock window.confirm to return true
        cy.window().then((win) => {
            cy.stub(win, 'confirm').returns(true);
        });

        cy.get('[data-testid="delete-article-button"]').click();

        // Should navigate back to articles list after deletion
        cy.url().should('eq', Cypress.config().baseUrl + '/articles');
        cy.get('[data-testid="notification"]').should('contain', 'deleted successfully');
    });

    it('should not delete article when confirmation is cancelled', () => {
        // Mock window.confirm to return false
        cy.window().then((win) => {
            cy.stub(win, 'confirm').returns(false);
        });

        // Get current URL and store it
        cy.url().then((currentUrl) => {
            cy.get('[data-testid="delete-article-button"]').click();

            // Should stay on the same page
            cy.url().should('eq', currentUrl);
        });

        cy.get('[data-testid="article-detail"]').should('be.visible');
    });

    it('should navigate back to articles list via breadcrumb', () => {
        cy.get('[data-testid="breadcrumb"]').within(() => {
            cy.contains('Articles').click();
        });

        cy.url().should('eq', Cypress.config().baseUrl + '/articles');
        cy.get('[data-testid="articles-grid"]').should('be.visible');
    });

    it('should display article tags', () => {
        cy.get('[data-testid="article-tags"]').should('be.visible');
        cy.get('[data-testid="article-tag"]').should('have.length.greaterThan', 0);
    });

    it('should format dates correctly', () => {
        cy.get('[data-testid="article-created-date"]').should('be.visible');

        // Check date format (should be human readable)
        cy.get('[data-testid="article-created-date"]').should('not.contain', 'T');
        cy.get('[data-testid="article-created-date"]').should('not.contain', 'Z');

        // Check updated date only if it exists (article has been edited)
        cy.get('body').then(($body) => {
            if ($body.find('[data-testid="article-updated-date"]').length > 0) {
                cy.get('[data-testid="article-updated-date"]').should('be.visible');
                cy.get('[data-testid="article-updated-date"]').should('not.contain', 'T');
                cy.get('[data-testid="article-updated-date"]').should('not.contain', 'Z');
            }
        });
    });

    it('should show updated date after editing article', () => {
        // Navigate to edit page
        cy.get('[data-testid="edit-article-button"]').click();
        cy.get('[data-testid="article-form"]').should('be.visible');

        // Make a small edit to trigger update
        cy.get('[data-testid="title-input"]').then(($input) => {
            const currentTitle = $input.val();
            cy.get('[data-testid="title-input"]').clear().type(currentTitle + ' (Edited)');
        });

        // Submit the form
        cy.get('[data-testid="submit-button"]').click();

        // Should be back on detail page
        cy.get('[data-testid="article-detail"]').should('be.visible');

        // Now updated date should be visible
        cy.get('[data-testid="article-updated-date"]').should('be.visible');
        cy.get('[data-testid="article-updated-date"]').should('contain', 'Updated');
    });
});