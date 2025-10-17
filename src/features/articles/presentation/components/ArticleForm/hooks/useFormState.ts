import { useState, useEffect } from 'react';
import type { CreateArticleRequest } from '../../../../domain/entities/Article';

/**
 * Hook for managing form state
 * Single Responsibility: Form data state management only
 */
export const useFormState = (initialData?: Partial<CreateArticleRequest>) => {
    const [formData, setFormData] = useState<CreateArticleRequest>({
        title: initialData?.title || '',
        content: initialData?.content || '',
        category: initialData?.category || '',
        subcategory: initialData?.subcategory || '',
        author: initialData?.author || '',
        tags: initialData?.tags || [],
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title || '',
                content: initialData.content || '',
                category: initialData.category || '',
                subcategory: initialData.subcategory || '',
                author: initialData.author || '',
                tags: initialData.tags || [],
            });
        }
    }, [initialData]);

    const updateField = (field: keyof CreateArticleRequest, value: string | string[]) => {
        setFormData(prev => ({
            ...prev,
            [field]: value,
        }));

        // Clear subcategory if category changes
        if (field === 'category') {
            setFormData(prev => ({
                ...prev,
                subcategory: '',
            }));
        }
    };

    const resetForm = () => {
        setFormData({
            title: '',
            content: '',
            category: '',
            subcategory: '',
            author: '',
            tags: [],
        });
    };

    return {
        formData,
        updateField,
        resetForm
    };
};