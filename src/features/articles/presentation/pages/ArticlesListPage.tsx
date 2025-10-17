import React, { useState } from 'react';
import { useArticlesList } from '../../infrastructure/hooks';
import type { Article, ArticleFilters } from '../../domain/entities/Article';
import { ArticleCard } from '../components/ArticleCard/ArticleCard';
import { ArticleFiltersComponent } from '../components/ArticleFilters/ArticleFilters';
import { Pagination } from '../components/Pagination/Pagination';
import { ErrorMessage } from '../../../../shared/components/ErrorMessage/ErrorMessage';
import { ArticlesLoading } from '../components/ArticlesLoading/ArticlesLoading';
import './ArticlesListPage.css';

export const ArticlesListPage: React.FC = () => {
    const [filters, setFilters] = useState<ArticleFilters>({});
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 6;

    const { data, isLoading, error, isError } = useArticlesList(filters, currentPage, pageSize);

    const handleFiltersChange = (newFilters: ArticleFilters) => {
        setFilters(newFilters);
        setCurrentPage(1); // Reset to first page when filters change
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="articles-list-page">
            <div className="page-header">
                <h1>Articles</h1>
                <p className="page-description">
                    Discover and explore our collection of articles across various categories.
                </p>
            </div>

            <ArticleFiltersComponent filters={filters} onFiltersChange={handleFiltersChange} />

            <div className="articles-content">
                {isError ? (
                    <ErrorMessage
                        message={error?.message || 'Failed to load articles'}
                        onRetry={() => window.location.reload()}
                    />
                ) : isLoading ? (
                    <ArticlesLoading message="Loading articles..." />
                ) : data ? (
                    <>
                        <div className="articles-meta">
                            <p className="results-count">
                                Showing {data.articles.length} of {data.total} articles
                                {currentPage > 1 && ` (Page ${currentPage} of ${data.totalPages})`}
                            </p>
                        </div>

                        {data.articles.length === 0 ? (
                            <div className="no-articles" data-testid="no-articles">
                                <h3>No articles found</h3>
                                <p>Try adjusting your filters or search terms.</p>
                            </div>
                        ) : (
                            <>
                                <div className="articles-grid" data-testid="articles-grid">
                                    {data.articles.map((article: Article) => (
                                        <ArticleCard key={article.id} article={article} />
                                    ))}
                                </div>

                                {data.totalPages > 1 && (
                                    <Pagination
                                        currentPage={currentPage}
                                        totalPages={data.totalPages}
                                        onPageChange={handlePageChange}
                                    />
                                )}
                            </>
                        )}
                    </>
                ) : null}
            </div>
        </div>
    );
};