/**
 * Barrel exports for article hooks
 * Follows Dependency Inversion Principle:
 * - High-level modules (components) depend on abstractions (these exports)
 * - Not on low-level modules (specific hook implementations)
 */

// Queries
export { useArticlesList, useArticleById, ARTICLE_QUERY_KEYS } from './queries/useArticleQueries';

// Mutations
export { useCreateArticle, useUpdateArticle, useDeleteArticle } from './mutations/useArticleMutations';
export { useRateArticle } from './mutations/useArticleRatingMutations';
export { useToggleFavorite } from './mutations/useArticleFavoriteMutations';

// Services
export { useNotificationService } from './services/useNotificationService';
export { useCacheService } from './services/useCacheService';

// Composite hooks for common use cases
export { useArticleManagement } from './composites/useArticleManagement';
export { useArticleInteractions } from './composites/useArticleInteractions';