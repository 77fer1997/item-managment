import { useQuery } from '@tanstack/react-query';
import { MockArticleRepository } from '../../api/MockArticleRepository';
import type { ArticleFilters } from '../../../domain/entities/Article';

const articleRepository = MockArticleRepository.getInstance();

export const ARTICLE_QUERY_KEYS = {
    articles: ['articles'] as const,
    article: (id: string) => ['articles', id] as const,
    articlesList: (filters: ArticleFilters, page: number, limit: number) =>
        ['articles', 'list', filters, page, limit] as const,
};

/**
 * Hook for fetching paginated articles with filters
 * Single Responsibility: Article list queries only
 */
export const useArticlesList = (filters: ArticleFilters = {}, page: number = 1, limit: number = 10) => {
    return useQuery({
        queryKey: ARTICLE_QUERY_KEYS.articlesList(filters, page, limit),
        queryFn: () => articleRepository.getArticles(filters, page, limit),
        staleTime: 2 * 60 * 1000, // 2 minutes to refetch
    });
};

/**
 * Hook for fetching a single article by ID
 * Single Responsibility: Single article queries only
 */
export const useArticleById = (id: string) => {
    return useQuery({
        queryKey: ARTICLE_QUERY_KEYS.article(id),
        queryFn: () => articleRepository.getArticleById(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
};