import { useMutation, useQueryClient } from '@tanstack/react-query';
import { MockArticleRepository } from '../../api/MockArticleRepository';
import type { Article } from '../../../domain/entities/Article';
import { ARTICLE_QUERY_KEYS } from '../queries/useArticleQueries';
import { useNotificationService } from '../services/useNotificationService';

const articleRepository = MockArticleRepository.getInstance();

/**
 * Hook for rating articles
 * Single Responsibility: Article rating only
 */
export const useRateArticle = () => {
    const queryClient = useQueryClient();
    const { showSuccessNotification, showErrorNotification } = useNotificationService();

    return useMutation({
        mutationFn: ({ id, rating }: { id: string; rating: number }) =>
            articleRepository.rateArticle(id, rating),
        onSuccess: (updatedArticle: Article) => {
            queryClient.invalidateQueries({ queryKey: ARTICLE_QUERY_KEYS.articles });
            queryClient.setQueryData(ARTICLE_QUERY_KEYS.article(updatedArticle.id), updatedArticle);
            showSuccessNotification('Rating submitted successfully!');
        },
        onError: (error: Error) => {
            showErrorNotification(`Failed to rate article: ${error.message}`);
        },
    });
};