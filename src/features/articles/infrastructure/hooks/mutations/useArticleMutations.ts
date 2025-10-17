import { useMutation, useQueryClient } from '@tanstack/react-query';
import { MockArticleRepository } from '../../api/MockArticleRepository';
import type { Article, CreateArticleRequest, UpdateArticleRequest } from '../../../domain/entities/Article';
import { ARTICLE_QUERY_KEYS } from '../queries/useArticleQueries';
import { useNotificationService } from '../services/useNotificationService';

const articleRepository = MockArticleRepository.getInstance();

/**
 * Hook for creating articles
 * Single Responsibility: Article creation only
 */
export const useCreateArticle = () => {
    const queryClient = useQueryClient();
    const { showSuccessNotification, showErrorNotification } = useNotificationService();

    return useMutation({
        mutationFn: (article: CreateArticleRequest) => articleRepository.createArticle(article),
        onSuccess: (createdArticle: Article) => {
            queryClient.invalidateQueries({ queryKey: ARTICLE_QUERY_KEYS.articles });
            // Also set the created article in cache for immediate access
            queryClient.setQueryData(ARTICLE_QUERY_KEYS.article(createdArticle.id), createdArticle);
            showSuccessNotification('Article created successfully!');
        },
        onError: (error: Error) => {
            showErrorNotification(`Failed to create article: ${error.message}`);
        },
    });
};

/**
 * Hook for updating articles
 * Single Responsibility: Article updates only
 */
export const useUpdateArticle = () => {
    const queryClient = useQueryClient();
    const { showSuccessNotification, showErrorNotification } = useNotificationService();

    return useMutation({
        mutationFn: (article: UpdateArticleRequest) => articleRepository.updateArticle(article),
        onSuccess: (updatedArticle: Article) => {
            queryClient.invalidateQueries({ queryKey: ARTICLE_QUERY_KEYS.articles });
            queryClient.setQueryData(ARTICLE_QUERY_KEYS.article(updatedArticle.id), updatedArticle);
            showSuccessNotification('Article updated successfully!');
        },
        onError: (error: Error) => {
            showErrorNotification(`Failed to update article: ${error.message}`);
        },
    });
};

/**
 * Hook for deleting articles
 * Single Responsibility: Article deletion only
 */
export const useDeleteArticle = () => {
    const queryClient = useQueryClient();
    const { showSuccessNotification, showErrorNotification } = useNotificationService();

    return useMutation({
        mutationFn: (id: string) => articleRepository.deleteArticle(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ARTICLE_QUERY_KEYS.articles });
            showSuccessNotification('Article deleted successfully!');
        },
        onError: (error: Error) => {
            showErrorNotification(`Failed to delete article: ${error.message}`);
        },
    });
};