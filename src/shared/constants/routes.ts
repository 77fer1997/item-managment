/**
 * Application Routes Constants
 * Centralized route definitions to avoid hardcoded strings throughout the application
 */

export const ROUTES = {
    // Root routes
    HOME: '/',

    // Article routes
    ARTICLES: '/articles',
    ARTICLES_NEW: '/articles/new',
    ARTICLES_EDIT: (id: string) => `/articles/${id}/edit`,
    ARTICLES_DETAIL: (id: string) => `/articles/${id}`,
    ARTICLES_CATEGORY: (categoryId: string) => `/articles/categories/${categoryId}`,
    ARTICLES_CATEGORY_WITH_SUBCATEGORY: (categoryId: string, subcategoryId: string) =>
        `/articles/categories/${categoryId}?subcategory=${subcategoryId}`,

    // Category routes
    CATEGORIES: '/categories',
    CATEGORIES_MANAGE: '/categories/manage',
    CATEGORIES_DETAIL: (id: string) => `/categories/${id}`,

    // Other routes
    NOT_FOUND: '/404',
} as const;

/**
 * Route patterns for React Router
 */
export const ROUTE_PATTERNS = {
    ARTICLES_EDIT: '/articles/:id/edit',
    ARTICLES_DETAIL: '/articles/:id',
    ARTICLES_CATEGORY: '/articles/categories/:categoryId',
    CATEGORIES_DETAIL: '/categories/:id',
} as const;

/**
 * Navigation items configuration
 */
export const NAVIGATION_ITEMS = [
    {
        to: ROUTES.ARTICLES,
        icon: '📄',
        label: 'All Articles',
        testId: 'nav-articles',
    },
    {
        to: ROUTES.CATEGORIES,
        icon: '📁',
        label: 'Categories Overview',
        testId: 'nav-categories',
    },
    {
        to: ROUTES.ARTICLES_NEW,
        icon: '➕',
        label: 'Create Article',
        testId: 'nav-create-article',
    },
] as const;