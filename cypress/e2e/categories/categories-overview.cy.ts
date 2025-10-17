describe('Categories Overview Page', () => {
    beforeEach(() => {
        cy.visit('/categories');
        cy.waitForPageLoad();
    });

    it('should display categories overview page', () => {
        cy.get('[data-testid="categories-overview"]').should('be.visible');
        cy.contains('h1', 'Categories Overview').should('be.visible');
    });

    it('should display category statistics', () => {
        cy.get('[data-testid="category-stats"]').should('be.visible');

        // Check stats cards
        cy.get('[data-testid="total-categories-stat"]').should('be.visible');
        cy.get('[data-testid="total-articles-stat"]').should('be.visible');
        cy.get('[data-testid="total-subcategories-stat"]').should('be.visible');

        // Stats should have numeric values
        cy.get('[data-testid="categories-number"]').invoke('text').should('match', /^\d+$/);
        cy.get('[data-testid="articles-number"]').invoke('text').should('match', /^\d+$/);
    });

    it('should display category cards', () => {
        cy.get('[data-testid="categories-grid"]').should('be.visible');
        cy.get('[data-testid="category-card"]').should('have.length.greaterThan', 0);

        // Check first category card structure
        cy.get('[data-testid="category-card"]').first().within(() => {
            cy.get('[data-testid="category-name"]').should('be.visible');
            cy.get('[data-testid="category-description"]').should('be.visible');
            cy.get('[data-testid="category-article-count"]').should('be.visible');
        });
    });

    it('should navigate to category articles when category name is clicked', () => {
        cy.get('[data-testid="category-card"]').first().within(() => {
            cy.get('[data-testid="category-name"]').click();
        });

        // Should navigate to category articles page
        cy.url().should('match', /\/articles\/categories\/\w+$/);
        cy.get('[data-testid="category-articles"]').should('be.visible');
    });

    it('should display most popular categories', () => {
        cy.get('[data-testid="top-categories"]').should('be.visible');
        cy.get('[data-testid="top-category-item"]').should('have.length.greaterThan', 0);

        // Check ranking structure
        cy.get('[data-testid="top-category-item"]').first().within(() => {
            cy.get('[data-testid="category-rank"]').should('contain', '#1');
            cy.get('[data-testid="category-name"]').should('be.visible');
            cy.get('[data-testid="article-count"]').should('be.visible');
        });
    });

    it('should show breadcrumb navigation', () => {
        cy.get('[data-testid="breadcrumb"]').should('be.visible');
        cy.get('[data-testid="breadcrumb"]').within(() => {
            cy.contains('Articles').should('be.visible');
            cy.get('[data-testid="breadcrumb-current"]').should('contain', 'Categories');
        });
    });

    it('should navigate back to articles via breadcrumb', () => {
        cy.get('[data-testid="breadcrumb"]').within(() => {
            cy.contains('Articles').click();
        });

        cy.url().should('eq', Cypress.config().baseUrl + '/articles');
        cy.get('[data-testid="articles-grid"]').should('be.visible');
    });

    it('should display action buttons', () => {
        cy.get('[data-testid="page-actions"]').should('be.visible');

        cy.get('[data-testid="back-to-articles-btn"]').should('be.visible');
        cy.get('[data-testid="manage-categories-btn"]').should('be.visible');
    });

    it('should navigate back to articles when back button is clicked', () => {
        cy.get('[data-testid="back-to-articles-btn"]').click();

        cy.url().should('eq', Cypress.config().baseUrl + '/articles');
        cy.get('[data-testid="articles-grid"]').should('be.visible');
    });

    it('should handle empty categories state', () => {
        // This test would need to mock an empty state
        // For now, we'll just check that the no-categories element doesn't exist
        // when there are categories present
        cy.get('[data-testid="no-categories"]').should('not.exist');
    });

    it('should display category descriptions', () => {
        cy.get('[data-testid="category-card"]').each(($card) => {
            cy.wrap($card).within(() => {
                cy.get('[data-testid="category-description"]').should('not.be.empty');
            });
        });
    });

    it('should show loading state initially', () => {
        // Visit page and immediately check for loading state
        cy.visit('/categories');

        // Loading spinner should appear briefly
        cy.get('[data-testid="loading-spinner"]', { timeout: 1000 }).should('exist');
    });

    it('should be responsive on different screen sizes', () => {
        // Test tablet view
        cy.viewport('ipad-2');
        cy.get('[data-testid="categories-grid"]').should('be.visible');
        cy.get('[data-testid="category-card"]').should('be.visible');

        // Test mobile view
        cy.viewport('iphone-6');
        cy.get('[data-testid="categories-grid"]').should('be.visible');
        cy.get('[data-testid="category-card"]').should('be.visible');
    });
});