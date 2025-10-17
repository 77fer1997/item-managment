import React from 'react';
import { Link } from 'react-router-dom';

interface ArticleCardContentProps {
    id: string;
    title: string;
    content: string;
}

/**
 * ArticleCard Content Component
 * Single Responsibility: Render article title and content preview
 */
export const ArticleCardContent: React.FC<ArticleCardContentProps> = ({
    id,
    title,
    content,
}) => {
    return (
        <Link to={`/articles/${id}`} className="article-link">
            <h3 className="article-title" data-testid="article-title">{title}</h3>
            <p className="article-content" data-testid="article-excerpt">{content}</p>
        </Link>
    );
};