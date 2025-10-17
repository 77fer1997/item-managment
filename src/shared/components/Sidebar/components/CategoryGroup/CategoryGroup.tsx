import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { Category } from '../../../../../features/categories/domain/entities/Category';
import { SubcategoryList } from '../SubcategoryList/SubcategoryList';
import { ROUTES } from '../../../../constants';

interface CategoryGroupProps {
    category: Category;
}

export const CategoryGroup: React.FC<CategoryGroupProps> = ({ category }) => {
    const location = useLocation();
    const categoryPath = ROUTES.ARTICLES_CATEGORY(category.id);
    const isActive = location.pathname === categoryPath;

    return (
        <div className="category-group">
            <Link
                to={categoryPath}
                className={`nav-item ${isActive ? 'active' : ''}`}
                data-testid={`category-${category.id}`}
            >
                📁 {category.name}
            </Link>
            <SubcategoryList
                subcategories={category.subcategories || []}
                categoryId={category.id}
            />
        </div>
    );
};