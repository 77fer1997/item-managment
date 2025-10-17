import React, { useState, useEffect } from 'react';
import type { ArticleFilters } from '../../../domain/entities/Article';
import { useFilterState } from './hooks/useFilterState';

import { useFilterExpansion } from './hooks/useFilterExpansion';
import { categoryService } from './services/CategoryService';
import {
    SearchInput,
    FilterToggle,
    CategorySelect,
    SubcategorySelect,
    ClearFiltersButton
} from './components';
import './ArticleFilters.css';

interface ArticleFiltersProps {
    filters: ArticleFilters;
    onFiltersChange: (filters: ArticleFilters) => void;
}

/**
 * ArticleFilters Component - Refactored following SOLID principles
 * 
 * Single Responsibility: Orchestrates filter UI components
 * Open/Closed: Extensible through composition of smaller components
 * Liskov Substitution: Components can be substituted with compatible implementations
 * Interface Segregation: Each component has focused, minimal interfaces
 * Dependency Inversion: Depends on abstractions (ICategoryService) not concretions
 */
export const ArticleFiltersComponent: React.FC<ArticleFiltersProps> = ({
    filters,
    onFiltersChange,
}) => {
    // Separate concerns using specialized hooks
    const { localFilters, updateFilter, clearAllFilters, hasActiveFilters } = useFilterState(
        filters,
        onFiltersChange
    );

    // Simplified search state management
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [isTyping, setIsTyping] = useState(false);

    // Update search term when filters change externally
    useEffect(() => {
        setSearchTerm(filters.search || '');
    }, [filters.search]);

    const handleSearchChange = (value: string) => {
        setSearchTerm(value);
        setIsTyping(true);
        // Auto-search after typing stops (debounced)
        setTimeout(() => setIsTyping(false), 300);
    };

    // Direct search handler
    const handleDirectSearch = () => {
        const trimmedSearch = searchTerm.trim();
        const newFilters = {
            ...localFilters,
            search: trimmedSearch || undefined
        };
        onFiltersChange(newFilters);
    };

    const { isExpanded, toggleExpansion } = useFilterExpansion();

    // Use service abstraction instead of direct dependency
    const categories = categoryService.getCategories();
    const selectedCategory = categoryService.getCategoryById(localFilters.category || '');

    const handleClearFilters = () => {
        clearAllFilters();
    };

    return (
        <div className="article-filters">
            <div className="filters-header">
                <SearchInput
                    value={searchTerm}
                    onChange={handleSearchChange}
                    isTyping={isTyping}
                    onSearch={handleDirectSearch}
                />

                <FilterToggle
                    isExpanded={isExpanded}
                    onToggle={toggleExpansion}
                />
            </div>

            {isExpanded && (
                <div className="filters-content">
                    <CategorySelect
                        categories={categories}
                        selectedCategory={localFilters.category}
                        onCategoryChange={(categoryId) => updateFilter('category', categoryId)}
                    />

                    {selectedCategory?.subcategories && (
                        <SubcategorySelect
                            subcategories={selectedCategory.subcategories}
                            selectedSubcategory={localFilters.subcategory}
                            onSubcategoryChange={(subcategoryId) => updateFilter('subcategory', subcategoryId)}
                        />
                    )}

                    {hasActiveFilters && (
                        <ClearFiltersButton onClear={handleClearFilters} />
                    )}
                </div>
            )}
        </div>
    );
};