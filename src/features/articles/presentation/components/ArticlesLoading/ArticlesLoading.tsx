import React from 'react';
import './ArticlesLoading.css';

interface ArticlesLoadingProps {
    message?: string;
}

export const ArticlesLoading: React.FC<ArticlesLoadingProps> = ({
    message = "Loading articles..."
}) => {
    return (
        <div className="articles-loading-container" data-testid="loading-spinner">
            <div className="articles-loading-content">
                <div className="loading-spinner">
                    <div className="spinner"></div>
                </div>
                <p className="loading-message">{message}</p>
            </div>

            {/* Skeleton cards for better UX */}
            <div className="skeleton-grid">
                {[1, 2, 3, 4, 5, 6].map((index) => (
                    <div key={index} className="skeleton-card">
                        <div className="skeleton-image"></div>
                        <div className="skeleton-content">
                            <div className="skeleton-title"></div>
                            <div className="skeleton-text"></div>
                            <div className="skeleton-text short"></div>
                            <div className="skeleton-meta">
                                <div className="skeleton-author"></div>
                                <div className="skeleton-rating"></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};