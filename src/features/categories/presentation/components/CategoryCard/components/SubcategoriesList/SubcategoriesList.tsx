import React from 'react';
import { Link } from 'react-router-dom';
import type { Subcategory } from '@/features/categories/domain/entities/Category';
import './SubcategoriesList.css';

interface SubcategoriesListProps {
    categoryId: string;
    subcategories: Subcategory[];
    title?: string;
}

/**
 * SubcategoriesList Component
 * Single Responsibility: Display list of subcategories
 */
export const SubcategoriesList: React.FC<SubcategoriesListProps> = ({
    categoryId,
    subcategories,
    title = "Subcategories:"
}) => {
    if (!subcategories || subcategories.length === 0) {
        return null;
    }

    return (
        <div className="subcategories">
            <h4 className="subcategories-title">{title}</h4>
            <div className="subcategories-list">
                {subcategories.map((subcategory) => (
                    <Link
                        key={subcategory.id}
                        to={`/articles/categories/${categoryId}?subcategory=${subcategory.id}`}
                        className="subcategory-link"
                    >
                        {subcategory.name}
                    </Link>
                ))}
            </div>
        </div>
    );
};