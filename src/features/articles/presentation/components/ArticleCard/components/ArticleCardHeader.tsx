import React from 'react';
import { CATEGORIES } from '@/features/categories/domain/entities/Category';

interface ArticleCardHeaderProps {
    category: string;
    subcategory?: string;
    isFavorite: boolean;
    isTogglingFavorite: boolean;
    onToggleFavorite: (e: React.MouseEvent) => void;
}

/**
 * ArticleCard Header Component
 * Single Responsibility: Render card header with category and favorite button
 */
export const ArticleCardHeader: React.FC<ArticleCardHeaderProps> = ({
    category,
    subcategory,
    isFavorite,
    isTogglingFavorite,
    onToggleFavorite,
}) => {
    // Get category display name
    const categoryData = CATEGORIES.find(cat => cat.id === category);
    const categoryDisplayName = categoryData?.name || category;

    return (
        <div className="article-card-header">
            <div className="article-meta">
                <span className="article-category" data-testid="article-category">{categoryDisplayName}</span>
                {subcategory && (
                    <span className="article-subcategory">{subcategory}</span>
                )}
            </div>
            <button
                className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
                onClick={onToggleFavorite}
                disabled={isTogglingFavorite}
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
                {isFavorite ? '❤️' : '🤍'}
            </button>
        </div>
    );
};