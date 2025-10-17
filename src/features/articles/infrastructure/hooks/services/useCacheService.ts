import { useQueryClient } from '@tanstack/react-query';
import { ARTICLE_QUERY_KEYS } from '../queries/useArticleQueries';
import type { Article } from '../../../domain/entities/Article';

/**
 * Service hook for managing React Query cache
 * Single Responsibility: Cache management only
 * 
 * Follows Open/Closed Principle:
 * - Open for extension (new cache operations)
 * - Closed for modification (existing operations are stable)
 */
export const useCacheService = () => {
    const queryClient = useQueryClient();

    const invalidateArticles = () => {
        queryClient.invalidateQueries({ queryKey: ARTICLE_QUERY_KEYS.articles });
    };

    const invalidateArticle = (id: string) => {
        queryClient.invalidateQueries({ queryKey: ARTICLE_QUERY_KEYS.article(id) });
    };

    const setArticleData = (article: Article) => {
        queryClient.setQueryData(ARTICLE_QUERY_KEYS.article(article.id), article);
    };

    const removeArticleData = (id: string) => {
        queryClient.removeQueries({ queryKey: ARTICLE_QUERY_KEYS.article(id) });
    };

    const prefetchArticle = (id: string) => {
        // Could be used for optimistic loading
        return queryClient.prefetchQuery({
            queryKey: ARTICLE_QUERY_KEYS.article(id),
            staleTime: 5 * 60 * 1000,
        });
    };

    return {
        invalidateArticles,
        invalidateArticle,
        setArticleData,
        removeArticleData,
        prefetchArticle,
    };
};