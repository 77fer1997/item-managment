describe('Articles List Page', () => {
    beforeEach(() => {
        cy.visit('/articles');
        cy.waitForPageLoad();
    });

    it('should display the articles list page', () => {
        cy.contains('h1', 'Articles').should('be.visible');
        cy.get('[data-testid="articles-grid"]').should('be.visible');
    });

    it('should display article cards', () => {
        cy.get('[data-testid="article-card"]').should('have.length.greaterThan', 0);

        // Check first article card has required elements
        cy.get('[data-testid="article-card"]').first().within(() => {
            cy.get('[data-testid="article-title"]').should('be.visible');
            cy.get('[data-testid="article-author"]').should('be.visible');
            cy.get('[data-testid="article-category"]').should('be.visible');
            cy.get('[data-testid="card-star-rating"]').should('be.visible');
        });
    });

    it('should filter articles by category', () => {
        // Open filters
        cy.get('[data-testid="filters-toggle"]').click();
        cy.get('[data-testid="filter-category"]').select('technology');

        // Wait for filtering to complete
        cy.get('[data-testid="articles-grid"]').should('be.visible');

        // Check that all visible articles are from technology category
        cy.get('[data-testid="article-card"]').each(($card) => {
            cy.wrap($card).find('[data-testid="article-category"]').should('contain', 'Technology');
        });
    });

    it('should search articles', () => {
        const searchTerm = 'React';

        cy.get('[data-testid="search-input"]').type(searchTerm);
        cy.get('[data-testid="search-button"]').click();

        // Wait for search results
        cy.get('[data-testid="articles-grid"]').should('be.visible');

        // Check that results contain search term
        cy.get('[data-testid="article-card"]').should('have.length.greaterThan', 0);
        cy.get('[data-testid="article-title"]').first().should('contain', searchTerm);
    });

    it('should navigate to article detail when clicking on article card', () => {
        cy.get('[data-testid="article-card"]').first().click();

        // Should navigate to article detail page
        cy.url().should('match', /\/articles\/\d+$/);
        cy.get('[data-testid="article-detail"]').should('be.visible');
    });

    it('should handle pagination', () => {
        // Check if pagination exists (only if there are enough articles)
        cy.get('body').then(($body) => {
            if ($body.find('[data-testid="pagination"]').length > 0) {
                cy.get('[data-testid="pagination"]').should('be.visible');

                // Click next page if available
                cy.get('[data-testid="pagination-next"]').then(($next) => {
                    if (!$next.hasClass('disabled')) {
                        cy.wrap($next).click();
                        cy.waitForPageLoad();
                        cy.get('[data-testid="articles-grid"]').should('be.visible');
                    }
                });
            }
        });
    });

    it('should show empty state when no articles match filters', () => {
        // First, let's test if search works at all by searching for something that exists
        cy.get('[data-testid="search-input"]').should('be.visible').clear();
        cy.get('[data-testid="search-input"]').type('React');
        cy.get('[data-testid="search-button"]').should('be.visible').click();

        // Wait for search to complete
        cy.wait(2000);

        // Should find at least one article with "React" in the title
        cy.get('[data-testid="articles-grid"]').should('be.visible');
        cy.get('[data-testid="article-card"]').should('have.length.greaterThan', 0);

        // Now test with a search term that won't match
        cy.get('[data-testid="search-input"]').clear();
        cy.get('[data-testid="search-input"]').type('xyznonexistentterm');
        cy.get('[data-testid="search-button"]').click();

        // Wait for search to complete and show empty state
        cy.get('[data-testid="no-articles"]', { timeout: 10000 }).should('be.visible');
        cy.contains('No articles found').should('be.visible');
    });
});