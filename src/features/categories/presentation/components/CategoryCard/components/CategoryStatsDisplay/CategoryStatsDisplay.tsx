import React from 'react';
import type { CategoryAggregate } from '@/features/categories/domain/entities/CategoryAggregate';
import './CategoryStatsDisplay.css';

interface CategoryStatsDisplayProps {
    category: CategoryAggregate;
}

/**
 * CategoryStatsDisplay Component
 * Single Responsibility: Display category statistics
 */
export const CategoryStatsDisplay: React.FC<CategoryStatsDisplayProps> = ({ category }) => {
    return (
        <div className="category-stats">
            <div className="stat-item">
                <span className="stat-label">Articles:</span>
                <span className="stat-value">{category.articleCount}</span>
            </div>
            <div className="stat-item">
                <span className="stat-label">Subcategories:</span>
                <span className="stat-value">{category.subcategoryCount}</span>
            </div>
            <div className="stat-item">
                <span className="stat-label">Status:</span>
                <span className={`stat-value status ${category.isActive ? 'active' : 'inactive'}`}>
                    {category.isActive ? 'Active' : 'Inactive'}
                </span>
            </div>
        </div>
    );
};