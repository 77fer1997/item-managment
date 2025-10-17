import { useQuery } from '@tanstack/react-query';
import { MockCategoryRepository } from '../../api/MockCategoryRepository';

const categoryRepository = new MockCategoryRepository();

export const CATEGORY_QUERY_KEYS = {
    categories: ['categories'] as const,
    category: (id: string) => ['categories', id] as const,
    categoriesWithStats: ['categories', 'with-stats'] as const,
    categoryStats: ['categories', 'stats'] as const,
    categoryArticleCount: (id: string) => ['categories', id, 'article-count'] as const,
};

/**
 * Hook for fetching basic categories
 * Single Responsibility: Basic category data only
 */
export const useBasicCategories = () => {
    return useQuery({
        queryKey: CATEGORY_QUERY_KEYS.categories,
        queryFn: () => categoryRepository.getCategories(),
        staleTime: 10 * 60 * 1000, // 10 minutes - categories don't change often
    });
};

/**
 * Hook for fetching categories with statistics
 * Single Responsibility: Category statistics only
 */
export const useCategoriesWithStats = () => {
    return useQuery({
        queryKey: CATEGORY_QUERY_KEYS.categoriesWithStats,
        queryFn: () => categoryRepository.getCategoriesWithStats(),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
};

/**
 * Hook for fetching single category with stats
 * Single Responsibility: Single category data only
 */
export const useCategoryById = (id: string) => {
    return useQuery({
        queryKey: CATEGORY_QUERY_KEYS.category(id),
        queryFn: () => categoryRepository.getCategoryById(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
    });
};

/**
 * Hook for fetching category statistics
 * Single Responsibility: Category analytics only
 */
export const useCategoryStats = () => {
    return useQuery({
        queryKey: CATEGORY_QUERY_KEYS.categoryStats,
        queryFn: () => categoryRepository.getCategoryStats(),
        staleTime: 2 * 60 * 1000, // 2 minutes
    });
};

/**
 * Hook for fetching article count for a category
 * Single Responsibility: Article count queries only
 */
export const useCategoryArticleCount = (categoryId: string) => {
    return useQuery({
        queryKey: CATEGORY_QUERY_KEYS.categoryArticleCount(categoryId),
        queryFn: () => categoryRepository.getCategoryArticleCount(categoryId),
        enabled: !!categoryId,
        staleTime: 1 * 60 * 1000, // 1 minute
    });
};