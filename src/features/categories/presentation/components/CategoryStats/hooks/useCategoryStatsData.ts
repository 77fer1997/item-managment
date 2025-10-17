import { useCategoryStats } from '../../../../infrastructure/hooks/useCategories';

/**
 * Hook for managing category stats data
 * Single Responsibility: Handle stats data fetching and state
 */
export const useCategoryStatsData = () => {
    const { data: stats, isLoading, error, isError } = useCategoryStats();

    return {
        stats,
        isLoading,
        error,
        isError,
        hasStats: !!stats,
        hasTopCategories: (stats?.categoriesWithMostArticles?.length || 0) > 0
    };
};