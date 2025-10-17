import { useState, useEffect } from 'react';
import type { ArticleFilters } from '../../../../domain/entities/Article';

/**
 * Hook for managing filter state
 * Single Responsibility: Filter state management only
 */
export const useFilterState = (
    initialFilters: ArticleFilters,
    onFiltersChange: (filters: ArticleFilters) => void
) => {
    const [localFilters, setLocalFilters] = useState<ArticleFilters>(initialFilters);

    useEffect(() => {
        setLocalFilters(initialFilters);
    }, [initialFilters]);

    const updateFilter = (key: keyof ArticleFilters, value: string | string[] | undefined) => {
        const newFilters = { ...localFilters, [key]: value };

        // Clear subcategory if category changes
        if (key === 'category') {
            newFilters.subcategory = undefined;
        }

        setLocalFilters(newFilters);
        onFiltersChange(newFilters);
    };

    const clearAllFilters = () => {
        const emptyFilters: ArticleFilters = {};
        setLocalFilters(emptyFilters);
        onFiltersChange(emptyFilters);
    };

    const hasActiveFilters = Object.values(localFilters).some(value =>
        value !== undefined && value !== '' && (Array.isArray(value) ? value.length > 0 : true)
    );

    return {
        localFilters,
        updateFilter,
        clearAllFilters,
        hasActiveFilters
    };
};