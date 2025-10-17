import React from 'react';
import { Link } from 'react-router-dom';
import { useCategoriesWithStats } from '../../infrastructure/hooks/useCategories';
import { CategoryCard } from '../components/CategoryCard/CategoryCard';
import { CategoryStats } from '../components/CategoryStats/CategoryStats';
import { LoadingSpinner } from '../../../../shared/components/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from '../../../../shared/components/ErrorMessage/ErrorMessage';

import type { CategoryAggregate } from '../../domain/entities/CategoryAggregate';
import { ROUTES } from '../../../../shared/constants';
import './CategoriesOverviewPage.css';

export const CategoriesOverviewPage: React.FC = () => {
    const { data: categories, isLoading, error, isError } = useCategoriesWithStats();

    if (isLoading) {
        return <LoadingSpinner message="Loading categories..." />;
    }

    if (isError) {
        return (
            <ErrorMessage
                message={error?.message || 'Failed to load categories'}
                onRetry={() => window.location.reload()}
            />
        );
    }

    return (
        <div className="categories-overview-page" data-testid="categories-overview">
            <div className="page-header">
                <div className="breadcrumb" data-testid="breadcrumb">
                    <Link to={ROUTES.ARTICLES}>Articles</Link>
                    <span className="breadcrumb-separator">›</span>
                    <span className="breadcrumb-current" data-testid="breadcrumb-current">Categories</span>
                </div>

                <div className="header-content">
                    <h1>Categories Overview</h1>
                    <p className="page-description">
                        Explore our content organized by categories. Each category contains articles
                        related to specific topics and interests.
                    </p>
                </div>
            </div>

            <CategoryStats />

            {categories && (
                <>
                    <div className="categories-section">
                        <div className="section-header">
                            <h2>Browse Categories</h2>
                            <p className="section-description">
                                Click on any category to explore articles or manage category settings.
                            </p>
                        </div>

                        {categories.length === 0 ? (
                            <div className="no-categories" data-testid="no-categories">
                                <h3>No categories found</h3>
                                <p>There are no categories available at the moment.</p>
                            </div>
                        ) : (
                            <div className="categories-grid" data-testid="categories-grid">
                                {categories.map((category: CategoryAggregate) => (
                                    <CategoryCard
                                        key={category.id}
                                        category={category}
                                        showStats={true}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="page-actions" data-testid="page-actions">
                        <Link to={ROUTES.ARTICLES} className="action-btn secondary" data-testid="back-to-articles-btn">
                            ← Back to Articles
                        </Link>
                        <button className="action-btn primary" data-testid="manage-categories-btn">
                            Manage Categories
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};