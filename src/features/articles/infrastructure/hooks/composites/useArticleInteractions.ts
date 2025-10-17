import { useRateArticle } from '../mutations/useArticleRatingMutations';
import { useToggleFavorite } from '../mutations/useArticleFavoriteMutations';
import { useUserInteractions } from '../../hooks/useUserInteractions';

/**
 * Composite hook for article interactions (rating, favorites)
 * Single Responsibility: Coordinate user interaction operations
 * 
 * Follows Composition over Inheritance:
 * - Composes multiple specialized hooks
 * - Provides unified interface for interactions
 */
export const useArticleInteractions = (articleId: string) => {
    const rateMutation = useRateArticle();
    const favoriteMutation = useToggleFavorite();
    const userInteractions = useUserInteractions(articleId);

    const rateArticle = (rating: number) => {
        if (!userInteractions.hasRated) {
            rateMutation.mutate({ id: articleId, rating });
        }
    };

    const toggleFavorite = () => {
        favoriteMutation.mutate(articleId);
    };

    const isLoading = rateMutation.isPending || favoriteMutation.isPending;
    const hasError = rateMutation.isError || favoriteMutation.isError;

    return {
        // User state
        hasRated: userInteractions.hasRated,
        userRating: userInteractions.userRating,
        isFavorite: userInteractions.isFavorite,
        ratedAt: userInteractions.ratedAt,
        favoritedAt: userInteractions.favoritedAt,

        // Operations
        rateArticle,
        toggleFavorite,

        // Loading states
        isLoading,
        hasError,
        isRating: rateMutation.isPending,
        isTogglingFavorite: favoriteMutation.isPending,

        // Errors
        ratingError: rateMutation.error,
        favoriteError: favoriteMutation.error,
    };
};