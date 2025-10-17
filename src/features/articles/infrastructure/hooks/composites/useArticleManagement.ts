import { useCreateArticle, useUpdateArticle, useDeleteArticle } from '../mutations/useArticleMutations';
import { useCacheService } from '../services/useCacheService';
import type { CreateArticleRequest, UpdateArticleRequest } from '../../../domain/entities/Article';

/**
 * Composite hook for article management operations
 * Single Responsibility: Coordinate CRUD operations
 * 
 * Follows Facade Pattern:
 * - Provides simplified interface for complex subsystem
 * - Hides complexity of individual mutations and cache management
 */
export const useArticleManagement = () => {
    const createMutation = useCreateArticle();
    const updateMutation = useUpdateArticle();
    const deleteMutation = useDeleteArticle();
    const cacheService = useCacheService();

    // Use mutateAsync to properly handle callbacks
    const createArticle = async (data: CreateArticleRequest, options?: { onSuccess?: (result: any) => void; onError?: (error: any) => void }) => {
        try {
            const result = await createMutation.mutateAsync(data);
            if (options?.onSuccess) {
                options.onSuccess(result);
            }
            return result;
        } catch (error) {
            if (options?.onError) {
                options.onError(error);
            }
            throw error;
        }
    };

    const updateArticle = async (data: UpdateArticleRequest, options?: { onSuccess?: (result: any) => void; onError?: (error: any) => void }) => {
        try {
            const result = await updateMutation.mutateAsync(data);
            if (options?.onSuccess) {
                options.onSuccess(result);
            }
            return result;
        } catch (error) {
            if (options?.onError) {
                options.onError(error);
            }
            throw error;
        }
    };

    const deleteArticle = async (id: string, options?: { onSuccess?: (result: any) => void; onError?: (error: any) => void }) => {
        try {
            const result = await deleteMutation.mutateAsync(id);
            if (options?.onSuccess) {
                options.onSuccess(result);
            }
            return result;
        } catch (error) {
            if (options?.onError) {
                options.onError(error);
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

        // Individual mutation states (for granular control)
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

        // Cache utilities
        cacheService,
    };
};