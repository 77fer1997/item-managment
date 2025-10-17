import React from 'react';
import type { CategoryAggregate } from '../../../domain/entities/CategoryAggregate';
import { useCategoryCardActions } from './hooks/useCategoryCardActions';
import {
    CategoryHeader,
    CategoryStatsDisplay,
    SubcategoriesList,
    CategoryFooter
} from './components';
import './CategoryCard.css';

interface CategoryCardProps {
    category: CategoryAggregate;
    showStats?: boolean;
    showActions?: boolean;
    onEdit?: (category: CategoryAggregate) => void;
    onDelete?: (category: CategoryAggregate) => void;
}

/**
 * CategoryCard Component - Refactored following SOLID principles
 * 
 * Single Responsibility: Orchestrates category card display
 * Open/Closed: Extensible through composition of smaller components
 * Liskov Substitution: Components can be substituted with compatible implementations
 * Interface Segregation: Each component has focused, minimal interfaces
 * Dependency Inversion: Depends on hook abstractions, not concrete implementations
 */
export const CategoryCard: React.FC<CategoryCardProps> = ({
    category,
    showStats = false,
    showActions = false,
    onEdit,
    onDelete,
}) => {
    const { handleEdit, handleDelete } = useCategoryCardActions(category, onEdit, onDelete);

    return (
        <div className="category-card" data-testid="category-card">
            <CategoryHeader
                categoryId={category.id}
                categoryName={category.name}
                showActions={showActions}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            <p className="category-description" data-testid="category-description">{category.description}</p>

            {showStats && (
                <CategoryStatsDisplay category={category} />
            )}

            <SubcategoriesList
                categoryId={category.id}
                subcategories={category.subcategories || []}
            />

            <CategoryFooter
                categoryId={category.id}
                articleCount={category.articleCount}
            />
        </div>
    );
};