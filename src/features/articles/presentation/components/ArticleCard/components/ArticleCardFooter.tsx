import React from 'react';
import { StarRating } from '../../StarRating/StarRating';

interface ArticleCardFooterProps {
    rating: number;
    ratingCount: number;
    author: string;
    createdAt: string;
    tags: string[];
    visibleTags: string[];
    hasMoreTags: boolean;
    remainingCount: number;
}

/**
 * ArticleCard Footer Component
 * Single Responsibility: Render article metadata (rating, author, date, tags)
 */
export const ArticleCardFooter: React.FC<ArticleCardFooterProps> = ({
    rating,
    ratingCount,
    author,
    createdAt,
    visibleTags,
    hasMoreTags,
    remainingCount,
}) => {
    return (
        <>
            <div className="article-footer">
                <div className="article-rating">
                    <StarRating rating={rating} readonly data-testid="card-star-rating" />
                    <span className="rating-count">({ratingCount})</span>
                </div>
                <div className="article-info">
                    <span className="article-author" data-testid="article-author">By {author}</span>
                    <span className="article-date">{createdAt}</span>
                </div>
            </div>

            {visibleTags.length > 0 && (
                <div className="article-tags">
                    {visibleTags.map((tag) => (
                        <span key={tag} className="tag">
                            {tag}
                        </span>
                    ))}
                    {hasMoreTags && (
                        <span className="tag-more">+{remainingCount} more</span>
                    )}
                </div>
            )}
        </>
    );
};