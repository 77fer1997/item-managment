import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MockArticleRepository } from '../api/MockArticleRepository';
import type { ArticleFilters, CreateArticleRequest, UpdateArticleRequest } from '../../domain/entities/Article';
import { useAppDispatch } from '../../../../shared/infrastructure/store/hooks';
import { addNotification } from '../../../../shared/infrastructure/store/slices/uiSlice';

const articleRepository = MockArticleRepository.getInstance();

export const QUERY_KEYS = {
    articles: ['articles'] as const,
    article: (id: string) => ['articles', id] as const,
    articlesList: (filters: ArticleFilters, page: number, limit: number) =>
        ['articles', 'list', filters, page, limit] as const,
};

export const useArticles = (filters: ArticleFilters = {}, page: number = 1, limit: number = 10) => {
    return useQuery({
        queryKey: QUERY_KEYS.articlesList(filters, page, limit),
        queryFn: () => articleRepository.getArticles(filters, page, limit),
        staleTime: 2 * 60 * 1000, // 2 minutes
    });
};

export const useArticle = (id: string) => {
    return useQuery({
        queryKey: QUERY_KEYS.article(id),
        queryFn: () => articleRepository.getArticleById(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
};

export const useCreateArticle = () => {
    const queryClient = useQueryClient();
    const dispatch = useAppDispatch();

    return useMutation({
        mutationFn: (article: CreateArticleRequest) => articleRepository.createArticle(article),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.articles });
            dispatch(addNotification({
                type: 'success',
                message: 'Article created successfully!',
            }));
        },
        onError: (error: Error) => {
            dispatch(addNotification({
                type: 'error',
                message: `Failed to create article: ${error.message}`,
            }));
        },
    });
};

export const useUpdateArticle = () => {
    const queryClient = useQueryClient();
    const dispatch = useAppDispatch();

    return useMutation({
        mutationFn: (article: UpdateArticleRequest) => articleRepository.updateArticle(article),
        onSuccess: (updatedArticle) => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.articles });
            queryClient.setQueryData(QUERY_KEYS.article(updatedArticle.id), updatedArticle);
            dispatch(addNotification({
                type: 'success',
                message: 'Article updated successfully!',
            }));
        },
        onError: (error: Error) => {
            dispatch(addNotification({
                type: 'error',
                message: `Failed to update article: ${error.message}`,
            }));
        },
    });
};

export const useDeleteArticle = () => {
    const queryClient = useQueryClient();
    const dispatch = useAppDispatch();

    return useMutation({
        mutationFn: (id: string) => articleRepository.deleteArticle(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.articles });
            dispatch(addNotification({
                type: 'success',
                message: 'Article deleted successfully!',
            }));
        },
        onError: (error: Error) => {
            dispatch(addNotification({
                type: 'error',
                message: `Failed to delete article: ${error.message}`,
            }));
        },
    });
};

export const useRateArticle = () => {
    const queryClient = useQueryClient();
    const dispatch = useAppDispatch();

    return useMutation({
        mutationFn: ({ id, rating }: { id: string; rating: number }) =>
            articleRepository.rateArticle(id, rating),
        onSuccess: (updatedArticle) => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.articles });
            queryClient.setQueryData(QUERY_KEYS.article(updatedArticle.id), updatedArticle);
            dispatch(addNotification({
                type: 'success',
                message: 'Rating submitted successfully!',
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

export const useToggleFavorite = () => {
    const queryClient = useQueryClient();
    const dispatch = useAppDispatch();

    return useMutation({
        mutationFn: (id: string) => articleRepository.toggleFavorite(id),
        onSuccess: (updatedArticle) => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.articles });
            queryClient.setQueryData(QUERY_KEYS.article(updatedArticle.id), updatedArticle);
            dispatch(addNotification({
                type: 'success',
                message: updatedArticle.isFavorite ? 'Added to favorites!' : 'Removed from favorites!',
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