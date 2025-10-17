import React from 'react';
import type { Article } from '../../../domain/entities/Article';
import { useArticleCardLogic } from './hooks/useArticleCardLogic';
import { truncateContent, formatTagsForDisplay } from './utils/textUtils';
import { ArticleCardHeader } from './components/ArticleCardHeader';
import { ArticleCardContent } from './components/ArticleCardContent';
import { ArticleCardFooter } from './components/ArticleCardFooter';
import { formatDate } from '@/shared/utils/dateUtils';
import './ArticleCard.css';

interface ArticleCardProps {
    article: Article;
}

/**
 * ArticleCard Component
 * Single Responsibility: Compose and render article card
 * 
 * Follows Composition Pattern:
 * - Delegates specific responsibilities to child components
 * - Uses custom hooks for business logic
 * - Uses utility functions for data transformation
 */
export const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
    const { isFavorite, isTogglingFavorite, handleToggleFavorite } = useArticleCardLogic(article);
    const { visibleTags, hasMoreTags, remainingCount } = formatTagsForDisplay(article.tags);

    return (
        <div className="article-card" data-testid="article-card">
            <ArticleCardHeader
                category={article.category}
                subcategory={article.subcategory}
                isFavorite={isFavorite}
                isTogglingFavorite={isTogglingFavorite}
                onToggleFavorite={handleToggleFavorite}
            />

            <ArticleCardContent
                id={article.id}
                title={article.title}
                content={truncateContent(article.content)}
            />

            <ArticleCardFooter
                rating={article.rating}
                ratingCount={article.ratingCount}
                author={article.author}
                createdAt={formatDate(article.createdAt)}
                tags={article.tags}
                visibleTags={visibleTags}
                hasMoreTags={hasMoreTags}
                remainingCount={remainingCount}
            />
        </div>
    );
};