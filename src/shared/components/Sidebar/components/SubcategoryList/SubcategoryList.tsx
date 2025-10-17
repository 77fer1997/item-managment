import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { Subcategory } from '../../../../../features/categories/domain/entities/Category';
import { ROUTES } from '../../../../constants';

interface SubcategoryListProps {
    subcategories: Subcategory[];
    categoryId: string;
}

export const SubcategoryList: React.FC<SubcategoryListProps> = ({
    subcategories,
    categoryId
}) => {
    const location = useLocation();

    if (!subcategories || subcategories.length === 0) {
        return null;
    }

    return (
        <div className="subcategories">
            {subcategories.map((subcategory: Subcategory) => {
                const subcategoryPath = ROUTES.ARTICLES_CATEGORY_WITH_SUBCATEGORY(categoryId, subcategory.id);
                const isActive = location.pathname === ROUTES.ARTICLES_CATEGORY(categoryId) &&
                    location.search.includes(`subcategory=${subcategory.id}`);

                return (
                    <Link
                        key={subcategory.id}
                        to={subcategoryPath}
                        className={`nav-item subcategory ${isActive ? 'active' : ''}`}
                        data-testid={`subcategory-${subcategory.id}`}
                    >
                        📂 {subcategory.name}
                    </Link>
                );
            })}
        </div>
    );
};