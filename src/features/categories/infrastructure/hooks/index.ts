/**
 * Barrel exports for category hooks
 * Follows Dependency Inversion Principle
 */

// Queries
export {
    useBasicCategories,
    useCategoriesWithStats,
    useCategoryById,
    useCategoryStats,
    useCategoryArticleCount,
    CATEGORY_QUERY_KEYS
} from './queries/useCategoryQueries';

// Mutations
export {
    useCreateCategory,
    useUpdateCategory,
    useDeleteCategory
} from './mutations/useCategoryMutations';

// Legacy export for backward compatibility
export { useBasicCategories as useCategories } from './queries/useCategoryQueries';