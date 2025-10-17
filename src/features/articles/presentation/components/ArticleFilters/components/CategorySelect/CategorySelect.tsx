import React from 'react';
import type { Category } from '@/features/categories/domain/entities/Category';
import './CategorySelect.css';

interface CategorySelectProps {
    categories: Category[];
    selectedCategory?: string;
    onCategoryChange: (categoryId: string | undefined) => void;
    label?: string;
}

/**
 * CategorySelect Component
 * Single Responsibility: Render category selection dropdown
 */
export const CategorySelect: React.FC<CategorySelectProps> = ({
    categories,
    selectedCategory,
    onCategoryChange,
    label = "Category"
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        onCategoryChange(value || undefined);
    };

    return (
        <div className="filter-group">
            <label htmlFor="category-select" className="filter-label">
                {label}
            </label>
            <select
                id="category-select"
                value={selectedCategory || ''}
                onChange={handleChange}
                className="filter-select"
                data-testid="filter-category"
            >
                <option value="">All Categories</option>
                {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                        {category.name}
                    </option>
                ))}
            </select>
        </div>
    );
};