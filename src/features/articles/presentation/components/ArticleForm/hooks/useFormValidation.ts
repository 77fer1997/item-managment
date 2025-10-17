import { useState } from 'react';
import type { CreateArticleRequest } from '../../../../domain/entities/Article';

/**
 * Hook for managing form validation
 * Single Responsibility: Form validation logic only
 */
export const useFormValidation = () => {
    const [errors, setErrors] = useState<Partial<CreateArticleRequest>>({});

    const validateForm = (formData: CreateArticleRequest): boolean => {
        const newErrors: Partial<CreateArticleRequest> = {};

        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
        }

        if (!formData.content.trim()) {
            newErrors.content = 'Content is required';
        } else if (formData.content.trim().length < 50) {
            newErrors.content = 'Content must be at least 50 characters long';
        }

        if (!formData.category) {
            newErrors.category = 'Category is required';
        }

        if (!formData.author.trim()) {
            newErrors.author = 'Author is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const clearFieldError = (field: keyof CreateArticleRequest) => {
        if (errors[field]) {
            setErrors(prev => ({
                ...prev,
                [field]: undefined,
            }));
        }
    };

    const clearAllErrors = () => {
        setErrors({});
    };

    return {
        errors,
        validateForm,
        clearFieldError,
        clearAllErrors
    };
};