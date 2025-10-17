import React from 'react';
import { Link } from 'react-router-dom';
import './CategoryFooter.css';

interface CategoryFooterProps {
    categoryId: string;
    articleCount: number;
    linkText?: string;
}

/**
 * CategoryFooter Component
 * Single Responsibility: Render category footer with view articles link
 */
export const CategoryFooter: React.FC<CategoryFooterProps> = ({
    categoryId,
    articleCount,
    linkText
}) => {
    const displayText = linkText || `View Articles (${articleCount})`;

    return (
        <div className="category-footer">
            <Link
                to={`/articles/categories/${categoryId}`}
                className="view-articles-btn"
                data-testid="category-article-count"
            >
                {displayText}
            </Link>
        </div>
    );
};