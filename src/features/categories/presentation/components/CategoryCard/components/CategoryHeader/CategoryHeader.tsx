import React from 'react';
import { Link } from 'react-router-dom';
import './CategoryHeader.css';

interface CategoryHeaderProps {
    categoryId: string;
    categoryName: string;
    showActions: boolean;
    onEdit: () => void;
    onDelete: () => void;
}

/**
 * CategoryHeader Component
 * Single Responsibility: Render category header with title and actions
 */
export const CategoryHeader: React.FC<CategoryHeaderProps> = ({
    categoryId,
    categoryName,
    showActions,
    onEdit,
    onDelete
}) => {
    return (
        <div className="category-card-header">
            <Link to={`/articles/categories/${categoryId}`} className="category-link">
                <h3 className="category-name" data-testid="category-name">{categoryName}</h3>
            </Link>
            {showActions && (
                <div className="category-actions">
                    <button
                        className="action-btn edit-btn"
                        onClick={onEdit}
                        aria-label={`Edit ${categoryName}`}
                    >
                        ✏️
                    </button>
                    <button
                        className="action-btn delete-btn"
                        onClick={onDelete}
                        aria-label={`Delete ${categoryName}`}
                    >
                        🗑️
                    </button>
                </div>
            )}
        </div>
    );
};