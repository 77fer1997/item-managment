import React from 'react';
import type { Subcategory } from '@/features/categories/domain/entities/Category';
import './SubcategorySelect.css';

interface SubcategorySelectProps {
    subcategories: Subcategory[];
    selectedSubcategory?: string;
    onSubcategoryChange: (subcategoryId: string | undefined) => void;
    label?: string;
}

/**
 * SubcategorySelect Component
 * Single Responsibility: Render subcategory selection dropdown
 */
export const SubcategorySelect: React.FC<SubcategorySelectProps> = ({
    subcategories,
    selectedSubcategory,
    onSubcategoryChange,
    label = "Subcategory"
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        onSubcategoryChange(value || undefined);
    };

    if (!subcategories || subcategories.length === 0) {
        return null;
    }

    return (
        <div className="filter-group">
            <label htmlFor="subcategory-select" className="filter-label">
                {label}
            </label>
            <select
                id="subcategory-select"
                value={selectedSubcategory || ''}
                onChange={handleChange}
                className="filter-select"
            >
                <option value="">All Subcategories</option>
                {subcategories.map((subcategory) => (
                    <option key={subcategory.id} value={subcategory.id}>
                        {subcategory.name}
                    </option>
                ))}
            </select>
        </div>
    );
};