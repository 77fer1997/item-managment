describe('Complete Article Workflow', () => {
    it('should complete full article lifecycle: create, view, edit, rate, favorite, delete', () => {
        const articleData = {
            title: 'E2E Test Article Workflow',
            content: 'This is a comprehensive test article that will go through the complete lifecycle of article management in our application. It includes creation, viewing, editing, rating, favoriting, and deletion.',
            category: 'technology',
            subcategory: 'web-dev',
            author: 'E2E Test User',
            tags: 'testing, e2e, workflow, cypress'
        };

        // Step 1: Navigate to create article page
        cy.visit('/');
        cy.waitForPageLoad();

        cy.get('[data-testid="nav-create-article"]').click();
        cy.url().should('include', '/articles/new');

        // Step 2: Create new article
        cy.get('[data-testid="title-input"]').type(articleData.title);
        cy.get('[data-testid="content-textarea"]').type(articleData.content);
        cy.get('[data-testid="category-select"]').select(articleData.category);
        cy.get('[data-testid="subcategory-select"]').select(articleData.subcategory);
        cy.get('[data-testid="author-input"]').type(articleData.author);
        cy.get('[data-testid="tags-input"]').type(articleData.tags + '{enter}');

        cy.get('[data-testid="submit-button"]').click();

        // Step 3: Verify article was created and we're on detail page
        cy.url().should('match', /\/articles\/\d+$/);
        cy.get('[data-testid="article-detail"]').should('be.visible');
        cy.get('[data-testid="article-title"]').should('contain', articleData.title);
        cy.get('[data-testid="notification"]').should('contain', 'created successfully');

        // Step 4: Rate the article
        cy.get('[data-testid="user-star-rating"]').within(() => {
            cy.get('[data-testid="star-4"]').click();
        });
        cy.get('[data-testid="notification"]').should('contain', 'Rating submitted successfully');

        // Step 5: Add to favorites
        cy.get('[data-testid="favorite-button"]').click();
        cy.get('[data-testid="notification"]').should('contain', 'favorite');
        cy.get('[data-testid="favorite-button"]').should('have.class', 'favorited');

        // Step 6: Edit the article
        cy.get('[data-testid="edit-article-button"]').click();
        cy.url().should('match', /\/articles\/\d+\/edit$/);

        const updatedTitle = articleData.title + ' (Updated)';
        cy.get('[data-testid="title-input"]').clear().type(updatedTitle);
        cy.get('[data-testid="submit-button"]').click();

        // Step 7: Verify edit was successful
        cy.url().should('match', /\/articles\/\d+$/);
        cy.get('[data-testid="article-title"]').should('contain', updatedTitle);
        cy.get('[data-testid="notification"]').should('contain', 'updated successfully');

        // Step 8: Navigate back to articles list
        cy.get('[data-testid="breadcrumb"]').within(() => {
            cy.contains('Articles').click();
        });

        // Step 9: Verify article appears in list with updates
        cy.get('[data-testid="articles-grid"]').should('be.visible');
        cy.get('[data-testid="article-card"]').should('contain', updatedTitle);

        // Step 10: Filter by category to find our article
        cy.get('[data-testid="filter-category"]').select('technology');
        cy.get('[data-testid="article-card"]').should('contain', updatedTitle);

        // Step 11: Go back to article detail for deletion
        cy.get('[data-testid="article-card"]').contains(updatedTitle).click();
        cy.get('[data-testid="article-detail"]').should('be.visible');

        // Step 12: Delete the article
        cy.window().then((win) => {
            cy.stub(win, 'confirm').returns(true);
        });

        cy.get('[data-testid="delete-article-button"]').click();

        // Step 13: Verify deletion and redirect
        cy.url().should('eq', Cypress.config().baseUrl + '/articles');
        cy.get('[data-testid="notification"]').should('contain', 'deleted successfully');

        // Step 14: Verify article no longer appears in list
        cy.get('[data-testid="articles-grid"]').should('not.contain', updatedTitle);
    });

    it('should handle article workflow with validation errors', () => {
        // Navigate to create article
        cy.visit('/articles/new');
        cy.waitForPageLoad();

        // Try to submit empty form
        cy.get('[data-testid="submit-button"]').click();

        // Should show validation errors
        cy.get('[data-testid="title-error"]').should('be.visible');
        cy.get('[data-testid="content-error"]').should('be.visible');
        cy.get('[data-testid="author-error"]').should('be.visible');

        // Fill form with invalid data (too short content)
        cy.get('[data-testid="title-input"]').type('Test Title');
        cy.get('[data-testid="content-textarea"]').type('Short'); // Too short
        cy.get('[data-testid="author-input"]').type('Test Author');

        cy.get('[data-testid="submit-button"]').click();

        // Should show content length error
        cy.get('[data-testid="content-error"]').should('be.visible');
        cy.get('[data-testid="content-error"]').should('contain', 'at least');

        // Fix the content
        cy.get('[data-testid="content-textarea"]').clear().type(
            'This is now a properly sized content that meets the minimum requirements for article creation.'
        );
        cy.get('[data-testid="category-select"]').select('technology');

        // Should be able to submit now
        cy.get('[data-testid="submit-button"]').click();
        cy.url().should('match', /\/articles\/\d+$/);
    });

    it('should handle navigation between different sections', () => {
        // Start at home
        cy.visit('/');
        cy.waitForPageLoad();

        // Navigate through sidebar
        cy.get('[data-testid="nav-categories"]').click();
        cy.url().should('include', '/categories');
        cy.get('[data-testid="categories-overview"]').should('be.visible');

        // Navigate to specific category
        cy.get('[data-testid="category-card"]').first().click();
        cy.url().should('match', /\/articles\/categories\/\w+$/);

        // Navigate to create article
        cy.get('[data-testid="nav-create-article"]').click();
        cy.url().should('include', '/articles/new');

        // Navigate back to articles
        cy.get('[data-testid="nav-articles"]').click();
        cy.url().should('include', '/articles');

        // Check that active states are working
        cy.get('[data-testid="nav-articles"]').should('have.class', 'active');
        cy.get('[data-testid="nav-categories"]').should('not.have.class', 'active');
    });
});