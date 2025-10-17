import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useArticle, useUpdateArticle } from '../../infrastructure/hooks/useArticles';
import type { UpdateArticleRequest } from '../../domain/entities/Article';
import { ArticleForm } from '../components/ArticleForm/ArticleForm';
import { LoadingSpinner } from '../../../../shared/components/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from '../../../../shared/components/ErrorMessage/ErrorMessage';
import { ROUTES } from '../../../../shared/constants';
import './EditArticlePage.css';

export const EditArticlePage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const { data: article, isLoading, error, isError } = useArticle(id!);
    const updateArticleMutation = useUpdateArticle();

    const handleSubmit = (articleData: Omit<UpdateArticleRequest, 'id'>) => {
        if (article) {
            updateArticleMutation.mutate(
                { ...articleData, id: article.id },
                {
                    onSuccess: (updatedArticle) => {
                        navigate(ROUTES.ARTICLES_DETAIL(updatedArticle.id));
                    }
                }
            );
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
        <div className="edit-article-page">
            <div className="page-header">
                <div className="breadcrumb">
                    <Link to={ROUTES.ARTICLES}>Articles</Link>
                    <span className="breadcrumb-separator">›</span>
                    <Link to={ROUTES.ARTICLES_DETAIL(article.id)}>{article.title}</Link>
                    <span className="breadcrumb-separator">›</span>
                    <span className="breadcrumb-current">Edit</span>
                </div>

                <h1>Edit Article</h1>
                <p className="page-description">
                    Make changes to your article and update it for your readers.
                </p>
            </div>

            <div className="form-container">
                <ArticleForm
                    initialData={{
                        title: article.title,
                        content: article.content,
                        category: article.category,
                        subcategory: article.subcategory,
                        author: article.author,
                        tags: article.tags,
                    }}
                    onSubmit={handleSubmit}
                    isLoading={updateArticleMutation.isPending}
                    submitButtonText="Update Article"
                />
            </div>
        </div>
    );
};