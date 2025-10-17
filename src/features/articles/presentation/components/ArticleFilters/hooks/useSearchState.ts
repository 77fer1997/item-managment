import { useState, useEffect } from 'react';
import { useDebounce } from '@/shared/hooks';
import type { ArticleFilters } from '../../../../domain/entities/Article';

/**
 * Hook for managing search state with debouncing
 * Single Responsibility: Search state and debouncing logic
 */
export const useSearchState = (
    initialSearch: string,
    localFilters: ArticleFilters,
    onFiltersChange: (filters: ArticleFilters) => void
) => {
    const [searchTerm, setSearchTerm] = useState<string>(initialSearch);

    // Debounce search term with 500ms delay
    const debouncedSearchTerm = useDebounce(searchTerm, 500);

    useEffect(() => {
        setSearchTerm(initialSearch);
    }, [initialSearch]);

    // Update filters when debounced search term changes
    useEffect(() => {
        if (debouncedSearchTerm !== (localFilters.search || '')) {
            const newFilters = {
                ...localFilters,
                search: debouncedSearchTerm || undefined
            };
            onFiltersChange(newFilters);
        }
    }, [debouncedSearchTerm, localFilters, onFiltersChange]);

    const updateSearchTerm = (value: string) => {
        setSearchTerm(value);
    };

    const clearSearch = () => {
        setSearchTerm('');
    };

    const triggerSearch = () => {
        // Immediately trigger search with current search term
        const trimmedSearch = searchTerm.trim();
        const newFilters = {
            ...localFilters,
            search: trimmedSearch || undefined
        };
        // Force the search to be applied immediately
        onFiltersChange(newFilters);
    };

    // Check if user is typing (search term differs from debounced value)
    const isTyping = searchTerm !== debouncedSearchTerm && searchTerm.length > 0;

    return {
        searchTerm,
        updateSearchTerm,
        clearSearch,
        triggerSearch,
        isTyping
    };
};