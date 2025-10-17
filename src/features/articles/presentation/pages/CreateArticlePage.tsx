import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useArticleManagement } from '../../infrastructure/hooks/composites/useArticleManagement';
import type { CreateArticleRequest } from '../../domain/entities/Article';
import { ArticleForm } from '../components/ArticleForm/ArticleForm';
import { Breadcrumb } from '../../../../shared/components/Breadcrumb/Breadcrumb';
import { ROUTES } from '../../../../shared/constants';
import './CreateArticlePage.css';

export const CreateArticlePage: React.FC = () => {
    const navigate = useNavigate();
    const { createArticle, createState } = useArticleManagement();

    const handleSubmit = (articleData: CreateArticleRequest) => {
        createArticle(articleData, {
            onSuccess: (newArticle) => {
                navigate(ROUTES.ARTICLES_DETAIL(newArticle.id));
            }
        });
    };

    return (
        <div className="create-article-page">
            <div className="page-header">
                <Breadcrumb />

                <h1>Create New Article</h1>
                <p className="page-description">
                    Share your knowledge and insights by creating a new article.
                </p>
            </div>

            <div className="form-container">
                <ArticleForm
                    onSubmit={handleSubmit}
                    isLoading={createState.isPending}
                    submitButtonText="Create Article"
                    loadingText="Creating..."
                />
            </div>
        </div>
    );
};