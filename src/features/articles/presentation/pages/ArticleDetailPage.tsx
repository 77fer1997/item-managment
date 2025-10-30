import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useArticleById } from '@/features/articles/infrastructure/hooks';
import { useArticleInteractions } from '@/features/articles/infrastructure/hooks/composites/useArticleInteractions';
import { useArticleManagement } from '@/features/articles/infrastructure/hooks/composites/useArticleManagement';
import { StarRating } from '@/features/articles/presentation/components/StarRating/StarRating';
import { LoadingSpinner } from '@/shared/components/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from '@/shared/components/ErrorMessage/ErrorMessage';

import { formatDateTime } from '@/shared/utils/dateUtils';
import { ROUTES } from '@/shared/constants';
import './ArticleDetailPage.css';

export const ArticleDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const { data: article, isLoading, error, isError } = useArticleById(id!);
    const interactions = useArticleInteractions(id!);
    const { deleteArticle, deleteState } = useArticleManagement();

    const handleRating = (rating: number) => {
        interactions.rateArticle(rating);
    };

    const handleToggleFavorite = () => {
        interactions.toggleFavorite();
    };

    const handleDelete = async () => {
        if (article && window.confirm('Are you sure you want to delete this article?')) {
            await deleteArticle(article.id, {
                onSuccess: () => {
                    navigate(ROUTES.ARTICLES);
                }
            });
        }
    };

    if (isLoading) {
        return <LoadingSpinner message="Loading article..." />;
    }

    if (isError || !article) {
        return (
            <ErrorMessage
                message={error?.message || 'Article not found'}
                onRetry={() => window.location.reload()}
            />
        );
    }

    return (
        <div className="article-detail-page" data-testid="article-detail">
            <div className="article-header">
                <div className="breadcrumb" data-testid="breadcrumb">
                    <Link to={ROUTES.ARTICLES}>Articles</Link>
                    <span className="breadcrumb-separator">›</span>
                    <span className="breadcrumb-current" data-testid="breadcrumb-current">{article.title}</span>
                </div>

                <div className="article-actions">
                    <Link to={`/articles/${article.id}/edit`} className="article-action-btn edit-btn" data-testid="edit-article-button">
                        ✏️ Edit
                    </Link>
                    <button
                        className="article-action-btn delete-btn"
                        onClick={handleDelete}
                        disabled={deleteState.isPending}
                        data-testid="delete-article-button"
                    >
                        🗑️ Delete
                    </button>
                </div>
            </div>

            <article className="article-content">
                <header className="article-meta">
                    <div className="meta-top">
                        <div className="categories">
                            <span className="category" data-testid="article-category">{article.category}</span>
                            {article.subcategory && (
                                <span className="subcategory">{article.subcategory}</span>
                            )}
                        </div>
                        <button
                            className={`favorite-btn ${interactions.isFavorite ? 'favorited' : ''}`}
                            onClick={handleToggleFavorite}
                            disabled={interactions.isTogglingFavorite}
                            data-testid="favorite-button"
                        >
                            {interactions.isFavorite ? '❤️' : '🤍'}
                        </button>
                    </div>

                    <h1 className="article-title" data-testid="article-title">{article.title}</h1>

                    <div className="meta-bottom">
                        <div className="author-info">
                            <span className="author" data-testid="article-author">By {article.author}</span>
                            <span className="date" data-testid="article-created-date">Published {formatDateTime(article.createdAt)}</span>
                            {article.updatedAt !== article.createdAt && (
                                <span className="updated" data-testid="article-updated-date">Updated {formatDateTime(article.updatedAt)}</span>
                            )}
                        </div>

                        <div className="rating-section">
                            <div className="current-rating">
                                <StarRating rating={article.rating} readonly data-testid="current-star-rating" />
                                <span className="rating-text">
                                    {article.rating.toFixed(1)} ({article.ratingCount} rating{article.ratingCount !== 1 ? 's' : ''})
                                </span>
                            </div>
                            <div className="rate-article">
                                <span className="rate-label">
                                    {interactions.hasRated ? 'Your rating:' : 'Rate this article:'}
                                </span>
                                <StarRating
                                    rating={0}
                                    onRatingChange={handleRating}
                                    size="large"
                                    disabled={interactions.isRating}
                                    userRating={interactions.userRating}
                                    hasRated={interactions.hasRated}
                                    showUserRating={true}
                                    data-testid="user-star-rating"
                                />
                                {interactions.isRating && (
                                    <span className="rating-loading">Submitting rating...</span>
                                )}
                                {interactions.hasRated && (
                                    <div className="rating-info">
                                        <span className="rating-thanks">Thank you for rating this article!</span>
                                        {interactions.ratedAt && (
                                            <span className="rating-date">
                                                Rated on {new Date(interactions.ratedAt).toLocaleDateString()}
                                            </span>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                <div className="article-body">
                    <div className="content" data-testid="article-content">
                        {article.content.split('\n').map((paragraph: string, index: number) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>
                </div>

                {article.tags.length > 0 && (
                    <footer className="article-footer">
                        <div className="tags" data-testid="article-tags">
                            <span className="tags-label">Tags:</span>
                            {article.tags.map((tag: string) => (
                                <span key={tag} className="tag" data-testid="article-tag">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </footer>
                )}
            </article>
        </div>
    );
};