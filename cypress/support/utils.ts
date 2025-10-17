/**
 * Utility functions for Cypress tests
 */

/**
 * Wait for React Query to finish loading
 */
export const waitForReactQuery = () => {
    cy.get('[data-testid="loading-spinner"]', { timeout: 10000 }).should('not.exist');
};

/**
 * Fill article form with test data
 */
export const fillArticleForm = (articleData: {
    title: string;
    content: string;
    category: string;
    subcategory?: string;
    author: string;
    tags: string;
}) => {
    cy.get('[data-testid="title-input"]').clear().type(articleData.title);
    cy.get('[data-testid="content-textarea"]').clear().type(articleData.content);
    cy.get('[data-testid="category-select"]').select(articleData.category);

    if (articleData.subcategory) {
        cy.get('[data-testid="subcategory-select"]').select(articleData.subcategory);
    }

    cy.get('[data-testid="author-input"]').clear().type(articleData.author);
    cy.get('[data-testid="tags-input"]').clear().type(articleData.tags + '{enter}');
};

/**
 * Check if notification appears with specific message
 */
export const checkNotification = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    cy.get('[data-testid="notification"]').should('be.visible');
    cy.get('[data-testid="notification"]').should('contain', message);
    cy.get('[data-testid="notification"]').should('have.class', type);
};

/**
 * Navigate using sidebar
 */
export const navigateViaSidebar = (item: 'articles' | 'categories' | 'create-article') => {
    cy.get(`[data-testid="nav-${item}"]`).click();
    waitForReactQuery();
};

/**
 * Check article card structure
 */
export const checkArticleCard = (cardSelector: string) => {
    cy.get(cardSelector).within(() => {
        cy.get('[data-testid="article-title"]').should('be.visible');
        cy.get('[data-testid="article-author"]').should('be.visible');
        cy.get('[data-testid="article-category"]').should('be.visible');
        cy.get('[data-testid="card-star-rating"]').should('be.visible');
        cy.get('[data-testid="article-excerpt"]').should('be.visible');
    });
};

/**
 * Check responsive behavior
 */
export const checkResponsive = (element: string) => {
    // Desktop
    cy.viewport(1280, 720);
    cy.get(element).should('be.visible');

    // Tablet
    cy.viewport('ipad-2');
    cy.get(element).should('be.visible');

    // Mobile
    cy.viewport('iphone-6');
    cy.get(element).should('be.visible');
};

/**
 * Mock API responses for testing
 */
export const mockApiResponse = (endpoint: string, fixture: string) => {
    cy.intercept('GET', endpoint, { fixture }).as(`mock${endpoint.replace(/[^a-zA-Z]/g, '')}`);
};

/**
 * Check accessibility basics
 */
export const checkA11y = (element: string) => {
    cy.get(element).should('have.attr', 'role');
    cy.get(element).should('be.visible');

    // Check for keyboard navigation
    cy.get(element).focus().should('have.focus');
};

/**
 * Simulate slow network for loading states
 */
export const simulateSlowNetwork = () => {
    cy.intercept('**/*', (req) => {
        req.reply((res) => {
            // Add 2 second delay
            return new Promise<void>((resolve) => {
                setTimeout(() => {
                    resolve();
                }, 2000);
            }).then(() => res);
        });
    });
};