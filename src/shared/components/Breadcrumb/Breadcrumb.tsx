import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Breadcrumb.css';

interface BreadcrumbItem {
    label: string;
    path?: string;
}

interface BreadcrumbProps {
    items?: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
    const location = useLocation();

    // Auto-generate breadcrumbs based on current path if no items provided
    const breadcrumbItems = items || generateBreadcrumbs(location.pathname);

    return (
        <nav className="breadcrumb" data-testid="breadcrumb">
            {breadcrumbItems.map((item, index) => (
                <span key={index} className="breadcrumb-item">
                    {index > 0 && <span className="breadcrumb-separator"> / </span>}
                    {item.path && index < breadcrumbItems.length - 1 ? (
                        <Link to={item.path} className="breadcrumb-link">
                            {item.label}
                        </Link>
                    ) : (
                        <span
                            className="breadcrumb-current"
                            data-testid={index === breadcrumbItems.length - 1 ? "breadcrumb-current" : undefined}
                        >
                            {item.label}
                        </span>
                    )}
                </span>
            ))}
        </nav>
    );
};

function generateBreadcrumbs(pathname: string): BreadcrumbItem[] {
    const segments = pathname.split('/').filter(Boolean);
    const breadcrumbs: BreadcrumbItem[] = [{ label: 'Home', path: '/' }];

    if (segments.includes('articles')) {
        breadcrumbs.push({ label: 'Articles', path: '/articles' });

        if (segments.includes('create')) {
            breadcrumbs.push({ label: 'Create Article' });
        } else if (segments.length > 1 && segments[1] !== 'create') {
            breadcrumbs.push({ label: 'Article Details' });
        }
    }

    if (segments.includes('categories')) {
        breadcrumbs.push({ label: 'Articles', path: '/articles' });
        breadcrumbs.push({ label: 'Categories' });
    }

    return breadcrumbs;
}