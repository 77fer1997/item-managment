describe('Create Article Page', () => {
    beforeEach(() => {
        cy.visit('/articles/new');
        cy.waitForPageLoad();
    });

    it('should display the create article form', () => {
        cy.get('[data-testid="article-form"]').should('be.visible');
        cy.contains('h1', 'Create New Article').should('be.visible');

        // Check all form fields are present
        cy.get('[data-testid="title-input"]').should('be.visible');
        cy.get('[data-testid="content-textarea"]').should('be.visible');
        cy.get('[data-testid="category-select"]').should('be.visible');
        cy.get('[data-testid="author-input"]').should('be.visible');
        cy.get('[data-testid="tags-input"]').should('be.visible');
    });

    it('should create a new article successfully', () => {
        const articleData = {
            title: 'Test Article Title',
            content: 'This is a test article content that should be long enough to be valid.',
            author: 'Test Author',
            tags: 'test, cypress, automation'
        };

        // Fill out the form
        cy.get('[data-testid="title-input"]').type(articleData.title);
        cy.get('[data-testid="content-textarea"]').type(articleData.content);
        cy.get('[data-testid="category-select"]').select('technology');
        cy.get('[data-testid="author-input"]').type(articleData.author);
        cy.get('[data-testid="tags-input"]').type(articleData.tags + '{enter}');

        // Submit the form
        cy.get('[data-testid="submit-button"]').click();

        // Should navigate to the new article's detail page
        cy.url().should('match', /\/articles\/\d+$/);
        cy.get('[data-testid="article-detail"]').should('be.visible');

        // Check that the article was created with correct data
        cy.get('[data-testid="article-title"]').should('contain', articleData.title);
        cy.get('[data-testid="article-author"]').should('contain', articleData.author);
        cy.get('[data-testid="article-content"]').should('contain', articleData.content);

        // Should show success notification
        cy.get('[data-testid="notification"]').should('contain', 'created successfully');
    });

    it('should show validation errors for empty required fields', () => {
        // Try to submit empty form
        cy.get('[data-testid="submit-button"]').click();

        // Should show validation errors
        cy.get('[data-testid="title-error"]').should('be.visible');
        cy.get('[data-testid="content-error"]').should('be.visible');
        cy.get('[data-testid="author-error"]').should('be.visible');

        // Should not navigate away
        cy.url().should('include', '/articles/new');
    });

    it('should show validation error for short content', () => {
        cy.get('[data-testid="title-input"]').type('Test Title');
        cy.get('[data-testid="content-textarea"]').type('Short'); // Too short
        cy.get('[data-testid="author-input"]').type('Test Author');

        cy.get('[data-testid="submit-button"]').click();

        cy.get('[data-testid="content-error"]').should('be.visible');
        cy.get('[data-testid="content-error"]').should('contain', 'at least');
    });

    it('should populate subcategory when category is selected', () => {
        cy.get('[data-testid="category-select"]').select('technology');

        // Subcategory field should become visible and populated
        cy.get('[data-testid="subcategory-select"]').should('be.visible');
        cy.get('[data-testid="subcategory-select"] option').should('have.length.greaterThan', 1);
    });

    it('should handle tags input correctly', () => {
        const tags = 'react, javascript, frontend, testing';
        cy.get('[data-testid="tags-input"]').type(tags + '{enter}');

        // Tags should be processed correctly (split by commas)
        cy.get('[data-testid="tags-preview"]').should('be.visible');
        cy.get('[data-testid="tag-chip"]').should('have.length', 4);
    });

    it('should navigate back to articles list via breadcrumb', () => {
        cy.get('[data-testid="breadcrumb"]').within(() => {
            cy.contains('Articles').click();
        });

        cy.url().should('eq', Cypress.config().baseUrl + '/articles');
        cy.get('[data-testid="articles-grid"]').should('be.visible');
    });

    it('should show loading state during form submission', () => {
        // Fill out form with valid data
        cy.get('[data-testid="title-input"]').type('Test Article');
        cy.get('[data-testid="content-textarea"]').type('This is a test article with enough content to be valid.');
        cy.get('[data-testid="category-select"]').select('technology');
        cy.get('[data-testid="author-input"]').type('Test Author');

        // Submit form and immediately check loading state
        cy.get('[data-testid="submit-button"]').click();

        // Should show loading state briefly (check immediately)
        cy.get('[data-testid="submit-button"]').should('be.disabled');
        cy.get('[data-testid="submit-button"]').should('contain', 'Creating...');

        // Wait for navigation to complete
        cy.url().should('match', /\/articles\/\d+$/);
    });

    it('should reset form when reset button is clicked', () => {
        // Fill out some fields
        cy.get('[data-testid="title-input"]').type('Test Title');
        cy.get('[data-testid="content-textarea"]').type('Test content');
        cy.get('[data-testid="author-input"]').type('Test Author');

        // Click reset button
        cy.get('[data-testid="reset-button"]').click();

        // All fields should be empty
        cy.get('[data-testid="title-input"]').should('have.value', '');
        cy.get('[data-testid="content-textarea"]').should('have.value', '');
        cy.get('[data-testid="author-input"]').should('have.value', '');
        cy.get('[data-testid="category-select"]').should('have.value', '');
    });
});