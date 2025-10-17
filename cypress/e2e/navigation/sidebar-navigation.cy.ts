describe('Sidebar Navigation', () => {
    beforeEach(() => {
        cy.visit('/');
        cy.waitForPageLoad();
    });

    it('should display sidebar with navigation items', () => {
        cy.get('[data-testid="sidebar"]').should('be.visible');

        // Check main navigation items
        cy.get('[data-testid="nav-articles"]').should('be.visible');
        cy.get('[data-testid="nav-categories"]').should('be.visible');
        cy.get('[data-testid="nav-create-article"]').should('be.visible');
    });

    it('should navigate to articles page', () => {
        cy.get('[data-testid="nav-articles"]').click();

        cy.url().should('include', '/articles');
        cy.get('[data-testid="articles-grid"]').should('be.visible');
        cy.get('[data-testid="nav-articles"]').should('have.class', 'active');
    });

    it('should navigate to categories page', () => {
        cy.get('[data-testid="nav-categories"]').click();

        cy.url().should('include', '/categories');
        cy.get('[data-testid="categories-overview"]').should('be.visible');
        cy.get('[data-testid="nav-categories"]').should('have.class', 'active');
    });

    it('should navigate to create article page', () => {
        cy.get('[data-testid="nav-create-article"]').click();

        cy.url().should('include', '/articles/new');
        cy.get('[data-testid="article-form"]').should('be.visible');
        cy.get('[data-testid="nav-create-article"]').should('have.class', 'active');
    });

    it('should display category groups with subcategories', () => {
        cy.get('[data-testid="categories-section"]').should('be.visible');

        // Check that technology category is present
        cy.get('[data-testid="category-technology"]').should('be.visible');
        cy.get('[data-testid="category-technology"]').should('contain', 'Technology');

        // Check subcategories are present
        cy.get('[data-testid="subcategory-web-dev"]').should('be.visible');
        cy.get('[data-testid="subcategory-mobile"]').should('be.visible');
        cy.get('[data-testid="subcategory-ai-ml"]').should('be.visible');
    });

    it('should navigate to category articles when category is clicked', () => {
        cy.get('[data-testid="category-technology"]').click();

        cy.url().should('include', '/articles/categories/technology');
        cy.get('[data-testid="category-articles"]').should('be.visible');
        cy.get('[data-testid="category-technology"]').should('have.class', 'active');
    });

    it('should navigate to subcategory articles when subcategory is clicked', () => {
        cy.get('[data-testid="subcategory-web-dev"]').click();

        cy.url().should('include', '/articles/categories/technology?subcategory=web-dev');
        cy.get('[data-testid="category-articles"]').should('be.visible');
        cy.get('[data-testid="subcategory-web-dev"]').should('have.class', 'active');
    });

    it('should toggle sidebar when hamburger menu is clicked', () => {
        // Click hamburger menu to close sidebar
        cy.get('[data-testid="sidebar-toggle"]').click();

        cy.get('[data-testid="sidebar"]').should('not.have.class', 'open');

        // Click again to open sidebar
        cy.get('[data-testid="sidebar-toggle"]').click();

        cy.get('[data-testid="sidebar"]').should('have.class', 'open');
    });

    it('should highlight active navigation item', () => {
        // Navigate to different pages and check active states
        cy.get('[data-testid="nav-articles"]').click();
        cy.get('[data-testid="nav-articles"]').should('have.class', 'active');
        cy.get('[data-testid="nav-categories"]').should('not.have.class', 'active');

        cy.get('[data-testid="nav-categories"]').click();
        cy.get('[data-testid="nav-categories"]').should('have.class', 'active');
        cy.get('[data-testid="nav-articles"]').should('not.have.class', 'active');
    });

    it('should be responsive on mobile viewport', () => {
        cy.viewport('iphone-6');

        // Sidebar should be closed by default on mobile
        cy.get('[data-testid="sidebar"]').should('not.have.class', 'open');

        // Should be able to open sidebar
        cy.get('[data-testid="sidebar-toggle"]').click();
        cy.get('[data-testid="sidebar"]').should('have.class', 'open');

        // Navigation should still work
        cy.get('[data-testid="nav-articles"]').click();
        cy.url().should('include', '/articles');
    });

    it('should show category icons', () => {
        cy.get('[data-testid="category-technology"]').within(() => {
            cy.get('.nav-icon').should('contain', '📁');
        });

        cy.get('[data-testid="subcategory-web-dev"]').within(() => {
            cy.get('.nav-icon').should('contain', '📂');
        });
    });
});