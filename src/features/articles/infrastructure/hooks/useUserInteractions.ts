import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAppDispatch, useAppSelector } from '../../../../shared/infrastructure/store/hooks';
import { rateArticle as rateArticleAction, toggleFavorite as toggleFavoriteAction } from '../../../../shared/infrastructure/store/slices/userInteractionsSlice';
import { addNotification } from '../../../../shared/infrastructure/store/slices/uiSlice';
import { MockArticleRepository } from '../api/MockArticleRepository';
import { ARTICLE_QUERY_KEYS } from './queries/useArticleQueries';

const articleRepository = MockArticleRepository.getInstance();

export const useUserInteractions = (articleId: string) => {
    const interaction = useAppSelector(state => state.userInteractions.interactions[articleId]);

    return {
        hasRated: interaction?.hasRated || false,
        userRating: interaction?.userRating,
        isFavorite: interaction?.isFavorite || false,
        ratedAt: interaction?.ratedAt,
        favoritedAt: interaction?.favoritedAt,
    };
};

export const useRateArticleWithPersistence = () => {
    const queryClient = useQueryClient();
    const dispatch = useAppDispatch();

    return useMutation({
        mutationFn: async ({ articleId, rating }: { articleId: string; rating: number }) => {
            // Update the article in the backend
            const updatedArticle = await articleRepository.rateArticle(articleId, rating);

            // Update local state
            dispatch(rateArticleAction({ articleId, rating }));

            return updatedArticle;
        },
        onSuccess: (updatedArticle) => {
            queryClient.invalidateQueries({ queryKey: ARTICLE_QUERY_KEYS.articles });
            queryClient.setQueryData(ARTICLE_QUERY_KEYS.article(updatedArticle.id), updatedArticle);
            dispatch(addNotification({
                type: 'success',
                message: 'Thank you for rating this article!',
            }));
        },
        onError: (error: Error) => {
            dispatch(addNotification({
                type: 'error',
                message: `Failed to rate article: ${error.message}`,
            }));
        },
    });
};

export const useToggleFavoriteWithPersistence = () => {
    const queryClient = useQueryClient();
    const dispatch = useAppDispatch();

    return useMutation({
        mutationFn: async (articleId: string) => {
            // Update the article in the backend
            const updatedArticle = await articleRepository.toggleFavorite(articleId);

            // Update local state
            dispatch(toggleFavoriteAction(articleId));

            return updatedArticle;
        },
        onSuccess: (updatedArticle) => {
            queryClient.invalidateQueries({ queryKey: ARTICLE_QUERY_KEYS.articles });
            queryClient.setQueryData(ARTICLE_QUERY_KEYS.article(updatedArticle.id), updatedArticle);

            const message = updatedArticle.isFavorite ? 'Added to favorites!' : 'Removed from favorites!';

            dispatch(addNotification({
                type: 'success',
                message,
            }));
        },
        onError: (error: Error) => {
            dispatch(addNotification({
                type: 'error',
                message: `Failed to update favorite: ${error.message}`,
            }));
        },
    });
};