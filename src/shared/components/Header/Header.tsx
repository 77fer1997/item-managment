import React from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../infrastructure/store/hooks';
import { toggleSidebar } from '../../infrastructure/store/slices/uiSlice.js';
import { ROUTES } from '../../constants';
import './Header.css';

export const Header: React.FC = () => {
    const dispatch = useAppDispatch();
    const { currentUser } = useAppSelector((state) => state.user);

    return (
        <header className="header">
            <div className="header-left">
                <button
                    className="sidebar-toggle"
                    onClick={() => dispatch(toggleSidebar())}
                    aria-label="Toggle sidebar"
                    data-testid="sidebar-toggle"
                >
                    ☰
                </button>
                <Link to="/" className="logo">
                    Article Manager
                </Link>
            </div>

            <nav className="header-nav">
                <Link to={ROUTES.ARTICLES} className="nav-link">
                    Articles
                </Link>
                <Link to={ROUTES.CATEGORIES} className="nav-link">
                    Categories
                </Link>
                <Link to={ROUTES.ARTICLES_NEW} className="nav-link create-btn">
                    Create Article
                </Link>
            </nav>

            <div className="header-right">
                {currentUser && (
                    <div className="user-info">
                        <span className="user-name">{currentUser.name}</span>
                    </div>
                )}
            </div>
        </header>
    );
};