import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants';
import './NotFoundPage.css';

export const NotFoundPage: React.FC = () => {
    return (
        <div className="not-found-page">
            <div className="not-found-content">
                <h1 className="not-found-title">404</h1>
                <h2 className="not-found-subtitle">Page Not Found</h2>
                <p className="not-found-description">
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <Link to={ROUTES.ARTICLES} className="not-found-link">
                    Go back to Articles
                </Link>
            </div>
        </div>
    );
};