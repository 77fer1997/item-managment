import { useMutation, useQueryClient } from '@tanstack/react-query';
import { MockCategoryRepository } from '../../api/MockCategoryRepository';
import type { CreateCategoryRequest, UpdateCategoryRequest } from '../../../domain/entities/CategoryAggregate';
import { CATEGORY_QUERY_KEYS } from '../queries/useCategoryQueries';
import { useNotificationService } from '../../../../articles/infrastructure/hooks/services/useNotificationService';

const categoryRepository = new MockCategoryRepository();

/**
 * Hook for creating categories
 * Single Responsibility: Category creation only
 */
export const useCreateCategory = () => {
    const queryClient = useQueryClient();
    const { showSuccessNotification, showErrorNotification } = useNotificationService();

    return useMutation({
        mutationFn: (category: CreateCategoryRequest) => categoryRepository.createCategory(category),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categories });
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categoriesWithStats });
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categoryStats });
            showSuccessNotification('Category created successfully!');
        },
        onError: (error: Error) => {
            showErrorNotification(`Failed to create category: ${error.message}`);
        },
    });
};

/**
 * Hook for updating categories
 * Single Responsibility: Category updates only
 */
export const useUpdateCategory = () => {
    const queryClient = useQueryClient();
    const { showSuccessNotification, showErrorNotification } = useNotificationService();

    return useMutation({
        mutationFn: (category: UpdateCategoryRequest) => categoryRepository.updateCategory(category),
        onSuccess: (updatedCategory) => {
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categories });
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categoriesWithStats });
            queryClient.setQueryData(CATEGORY_QUERY_KEYS.category(updatedCategory.id), updatedCategory);
            showSuccessNotification('Category updated successfully!');
        },
        onError: (error: Error) => {
            showErrorNotification(`Failed to update category: ${error.message}`);
        },
    });
};

/**
 * Hook for deleting categories
 * Single Responsibility: Category deletion only
 */
export const useDeleteCategory = () => {
    const queryClient = useQueryClient();
    const { showSuccessNotification, showErrorNotification } = useNotificationService();

    return useMutation({
        mutationFn: (id: string) => categoryRepository.deleteCategory(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categories });
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categoriesWithStats });
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categoryStats });
            showSuccessNotification('Category deleted successfully!');
        },
        onError: (error: Error) => {
            showErrorNotification(`Failed to delete category: ${error.message}`);
        },
    });
};