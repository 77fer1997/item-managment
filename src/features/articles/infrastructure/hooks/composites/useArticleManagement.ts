import { useCreateArticle, useUpdateArticle, useDeleteArticle } from '../mutations/useArticleMutations';
import type { Article, CreateArticleRequest, UpdateArticleRequest } from '../../../domain/entities/Article';

/**
 * Facade Pattern
 */
export const useArticleManagement = () => {
    const createMutation = useCreateArticle();
    const updateMutation = useUpdateArticle();
    const deleteMutation = useDeleteArticle();

    // Use mutateAsync to properly handle callbacks
    const createArticle = async (data: CreateArticleRequest, options?: { onSuccess?: (result: Article) => void; onError?: (error: Error) => void }) => {
        try {
            const result = await createMutation.mutateAsync(data);
            if (options?.onSuccess) {
                options.onSuccess(result);
            }
            return result;
        } catch (error) {
            if (options?.onError) {
                options.onError(error as Error);
            }
            throw error;
        }
    };

    const updateArticle = async (data: UpdateArticleRequest, options?: { onSuccess?: (result: Article) => void; onError?: (error: Error) => void }) => {
        try {
            const result = await updateMutation.mutateAsync(data);
            if (options?.onSuccess) {
                options.onSuccess(result);
            }
            return result;
        } catch (error) {
            if (options?.onError) {
                options.onError(error as Error);
            }
            throw error;
        }
    };

    const deleteArticle = async (id: string, options?: { onSuccess?: () => void; onError?: (error: Error) => void }) => {
        try {
            const result = await deleteMutation.mutateAsync(id);
            if (options?.onSuccess) {
                options.onSuccess();
            }
            return result;
        } catch (error) {
            if (options?.onError) {
                options.onError(error as Error);
            }
            throw error;
        }
    };

    const isLoading = createMutation.isPending || updateMutation.isPending || deleteMutation.isPending;
    const hasError = createMutation.isError || updateMutation.isError || deleteMutation.isError;

    return {
        // Operations
        createArticle,
        updateArticle,
        deleteArticle,

        // State
        isLoading,
        hasError,

        // Individual mutation states
        createState: {
            isPending: createMutation.isPending,
            isError: createMutation.isError,
            error: createMutation.error,
        },
        updateState: {
            isPending: updateMutation.isPending,
            isError: updateMutation.isError,
            error: updateMutation.error,
        },
        deleteState: {
            isPending: deleteMutation.isPending,
            isError: deleteMutation.isError,
            error: deleteMutation.error,
        },


    };
};