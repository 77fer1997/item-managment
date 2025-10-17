import React from 'react';
import { CATEGORIES, type Category } from '../../../../../features/categories/domain/entities/Category';
import { CategoryGroup } from '../CategoryGroup/CategoryGroup';

export const CategoriesSection: React.FC = () => {
    return (
        <div className="nav-section" data-testid="categories-section">
            <h3 className="nav-title">Categories</h3>
            {CATEGORIES.map((category: Category) => (
                <CategoryGroup
                    key={category.id}
                    category={category}
                />
            ))}
        </div>
    );
};