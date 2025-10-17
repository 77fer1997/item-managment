import { useMutation, useQueryClient } from '@tanstack/react-query';
import { MockArticleRepository } from '../../api/MockArticleRepository';
import { ARTICLE_QUERY_KEYS } from '../queries/useArticleQueries';
import { useNotificationService } from '../services/useNotificationService';
import { useAppDispatch } from '@/shared/infrastructure/store/hooks';
import { toggleFavorite as toggleFavoriteAction } from '@/shared/infrastructure/store/slices/userInteractionsSlice';

const articleRepository = MockArticleRepository.getInstance();

/**
 * Hook for toggling article favorites
 * Single Responsibility: Favorite management only
 */
export const useToggleFavorite = () => {
    const queryClient = useQueryClient();
    const dispatch = useAppDispatch();
    const { showSuccessNotification, showErrorNotification } = useNotificationService();

    return useMutation({
        mutationFn: (id: string) => articleRepository.toggleFavorite(id),
        onSuccess: (updatedArticle) => {
            // Update React Query cache
            queryClient.invalidateQueries({ queryKey: ARTICLE_QUERY_KEYS.articles });
            queryClient.setQueryData(ARTICLE_QUERY_KEYS.article(updatedArticle.id), updatedArticle);

            // Update Redux store for user interactions
            dispatch(toggleFavoriteAction(updatedArticle.id));

            showSuccessNotification(
                updatedArticle.isFavorite ? 'Added to favorites!' : 'Removed from favorites!'
            );
        },
        onError: (error: Error) => {
            showErrorNotification(`Failed to update favorite: ${error.message}`);
        },
    });
};