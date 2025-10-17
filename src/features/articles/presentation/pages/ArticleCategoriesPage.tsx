import React from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { useArticles } from '../../infrastructure/hooks/useArticles';
import { useCategories } from '../../../../features/categories/infrastructure/hooks/useCategories';
import { ArticleCard } from '../components/ArticleCard/ArticleCard';
import { LoadingSpinner } from '../../../../shared/components/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from '../../../../shared/components/ErrorMessage/ErrorMessage';
import './ArticleCategoriesPage.css';

export const ArticleCategoriesPage: React.FC = () => {
    const { categoryId } = useParams<{ categoryId?: string }>();
    const [searchParams] = useSearchParams();
    const subcategoryId = searchParams.get('subcategory');

    const { data: categories, isLoading: categoriesLoading } = useCategories();
    const category = categoryId && categories ? categories.find(cat => cat.id === categoryId) : null;
    const subcategory = category?.subcategories?.find(sub => sub.id === subcategoryId);

    const filters = {
        category: categoryId,
        subcategory: subcategoryId || undefined,
    };

    const { data, isLoading, error, isError } = useArticles(filters, 1, 20);

    if (isLoading || categoriesLoading) {
        return <LoadingSpinner message="Loading..." />;
    }

    if (isError) {
        return (
            <ErrorMessage
                message={error?.message || 'Failed to load articles'}
                onRetry={() => window.location.reload()}
            />
        );
    }

    return (
        <div className="article-categories-page" data-testid="category-articles">
            <div className="page-header">
                <div className="breadcrumb">
                    <Link to="/articles">Articles</Link>
                    <span className="breadcrumb-separator">›</span>
                    <Link to="/articles/categories">Categories</Link>
                    {category && (
                        <>
                            <span className="breadcrumb-separator">›</span>
                            <span className="breadcrumb-current">{category.name}</span>
                        </>
                    )}
                    {subcategory && (
                        <>
                            <span className="breadcrumb-separator">›</span>
                            <span className="breadcrumb-current">{subcategory.name}</span>
                        </>
                    )}
                </div>

                {!categoryId ? (
                    <div className="categories-overview">
                        <h1>Article Categories</h1>
                        <p className="page-description">
                            Browse articles by category to find content that interests you.
                        </p>
                    </div>
                ) : (
                    <div className="category-header">
                        <h1>{subcategory ? subcategory.name : category?.name}</h1>
                        <p className="category-description">
                            {subcategory ? subcategory.description : category?.description}
                        </p>
                    </div>
                )}
            </div>

            {!categoryId ? (
                // Show all categories
                <div className="categories-grid">
                    {categories?.map((cat) => (
                        <div key={cat.id} className="category-card">
                            <Link to={`/articles/categories/${cat.id}`} className="category-link">
                                <h3 className="category-name">{cat.name}</h3>
                                <p className="category-desc">{cat.description}</p>
                            </Link>

                            {cat.subcategories && cat.subcategories.length > 0 && (
                                <div className="subcategories">
                                    <h4 className="subcategories-title">Subcategories:</h4>
                                    <div className="subcategories-list">
                                        {cat.subcategories.map((subcat) => (
                                            <Link
                                                key={subcat.id}
                                                to={`/articles/categories/${cat.id}?subcategory=${subcat.id}`}
                                                className="subcategory-link"
                                            >
                                                {subcat.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                // Show articles for selected category/subcategory
                <div className="category-content">
                    {category && !subcategoryId && category.subcategories && category.subcategories.length > 0 && (
                        <div className="subcategories-nav">
                            <h3>Subcategories in {category.name}:</h3>
                            <div className="subcategory-buttons">
                                <Link
                                    to={`/articles/categories/${category.id}`}
                                    className={`subcategory-btn ${!subcategoryId ? 'active' : ''}`}
                                >
                                    All {category.name}
                                </Link>
                                {category.subcategories.map((subcat) => (
                                    <Link
                                        key={subcat.id}
                                        to={`/articles/categories/${category.id}?subcategory=${subcat.id}`}
                                        className={`subcategory-btn ${subcategoryId === subcat.id ? 'active' : ''}`}
                                    >
                                        {subcat.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {data && (
                        <>
                            <div className="articles-meta">
                                <p className="results-count">
                                    {data.total} article{data.total !== 1 ? 's' : ''} found
                                </p>
                            </div>

                            {data.articles.length === 0 ? (
                                <div className="no-articles">
                                    <h3>No articles found</h3>
                                    <p>There are no articles in this category yet.</p>
                                    <Link to="/articles/new" className="create-article-btn">
                                        Create the first article
                                    </Link>
                                </div>
                            ) : (
                                <div className="articles-grid">
                                    {data.articles.map((article) => (
                                        <ArticleCard key={article.id} article={article} />
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            )}
        </div>
    );
};