import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MockCategoryRepository } from '../api/MockCategoryRepository';
import type { CreateCategoryRequest, UpdateCategoryRequest } from '../../domain/entities/CategoryAggregate';
import { useAppDispatch } from '../../../../shared/infrastructure/store/hooks';
import { addNotification } from '../../../../shared/infrastructure/store/slices/uiSlice.js';

const categoryRepository = new MockCategoryRepository();

export const CATEGORY_QUERY_KEYS = {
    categories: ['categories'] as const,
    category: (id: string) => ['categories', id] as const,
    categoriesWithStats: ['categories', 'with-stats'] as const,
    categoryStats: ['categories', 'stats'] as const,
    categoryArticleCount: (id: string) => ['categories', id, 'article-count'] as const,
};

// Basic categories (for dropdowns, filters, etc.)
export const useCategories = () => {
    return useQuery({
        queryKey: CATEGORY_QUERY_KEYS.categories,
        queryFn: () => categoryRepository.getCategories(),
        staleTime: 10 * 60 * 1000, // 10 minutes - categories don't change often
    });
};

// Categories with statistics (for admin/analytics views)
export const useCategoriesWithStats = () => {
    return useQuery({
        queryKey: CATEGORY_QUERY_KEYS.categoriesWithStats,
        queryFn: () => categoryRepository.getCategoriesWithStats(),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
};

// Single category with stats
export const useCategory = (id: string) => {
    return useQuery({
        queryKey: CATEGORY_QUERY_KEYS.category(id),
        queryFn: () => categoryRepository.getCategoryById(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
    });
};

// Category statistics
export const useCategoryStats = () => {
    return useQuery({
        queryKey: CATEGORY_QUERY_KEYS.categoryStats,
        queryFn: () => categoryRepository.getCategoryStats(),
        staleTime: 2 * 60 * 1000, // 2 minutes
    });
};

// Article count for a specific category
export const useCategoryArticleCount = (categoryId: string) => {
    return useQuery({
        queryKey: CATEGORY_QUERY_KEYS.categoryArticleCount(categoryId),
        queryFn: () => categoryRepository.getCategoryArticleCount(categoryId),
        enabled: !!categoryId,
        staleTime: 1 * 60 * 1000, // 1 minute
    });
};

// Mutations
export const useCreateCategory = () => {
    const queryClient = useQueryClient();
    const dispatch = useAppDispatch();

    return useMutation({
        mutationFn: (category: CreateCategoryRequest) => categoryRepository.createCategory(category),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categories });
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categoriesWithStats });
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categoryStats });
            dispatch(addNotification({
                type: 'success',
                message: 'Category created successfully!',
            }));
        },
        onError: (error: Error) => {
            dispatch(addNotification({
                type: 'error',
                message: `Failed to create category: ${error.message}`,
            }));
        },
    });
};

export const useUpdateCategory = () => {
    const queryClient = useQueryClient();
    const dispatch = useAppDispatch();

    return useMutation({
        mutationFn: (category: UpdateCategoryRequest) => categoryRepository.updateCategory(category),
        onSuccess: (updatedCategory) => {
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categories });
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categoriesWithStats });
            queryClient.setQueryData(CATEGORY_QUERY_KEYS.category(updatedCategory.id), updatedCategory);
            dispatch(addNotification({
                type: 'success',
                message: 'Category updated successfully!',
            }));
        },
        onError: (error: Error) => {
            dispatch(addNotification({
                type: 'error',
                message: `Failed to update category: ${error.message}`,
            }));
        },
    });
};

export const useDeleteCategory = () => {
    const queryClient = useQueryClient();
    const dispatch = useAppDispatch();

    return useMutation({
        mutationFn: (id: string) => categoryRepository.deleteCategory(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categories });
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categoriesWithStats });
            queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.categoryStats });
            dispatch(addNotification({
                type: 'success',
                message: 'Category deleted successfully!',
            }));
        },
        onError: (error: Error) => {
            dispatch(addNotification({
                type: 'error',
                message: `Failed to delete category: ${error.message}`,
            }));
        },
    });
};