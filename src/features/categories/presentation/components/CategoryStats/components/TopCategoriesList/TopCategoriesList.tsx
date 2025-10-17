import React from 'react';
import type { CategoryStats } from '@/features/categories/domain/entities/CategoryAggregate';
import './TopCategoriesList.css';

interface TopCategoriesListProps {
    categories: CategoryStats['categoriesWithMostArticles'];
    title?: string;
}

/**
 * TopCategoriesList Component
 * Single Responsibility: Render list of top categories
 */
export const TopCategoriesList: React.FC<TopCategoriesListProps> = ({
    categories,
    title = "Most Popular Categories"
}) => {
    if (categories.length === 0) {
        return null;
    }

    return (
        <div className="top-categories" data-testid="top-categories">
            <h4 className="top-categories-title">{title}</h4>
            <div className="top-categories-list">
                {categories.map((category: CategoryStats['categoriesWithMostArticles'][0], index: number) => (
                    <div key={category.categoryId} className="top-category-item" data-testid="top-category-item">
                        <div className="category-rank" data-testid="category-rank">#{index + 1}</div>
                        <div className="category-info">
                            <div className="category-name" data-testid="category-name">{category.categoryName}</div>
                            <div className="category-count" data-testid="article-count">{category.articleCount} articles</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};