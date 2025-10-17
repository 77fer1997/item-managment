import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavItemProps {
    to: string;
    icon?: string;
    children: React.ReactNode;
    className?: string;
    testId?: string;
}

export const NavItem: React.FC<NavItemProps> = ({
    to,
    icon,
    children,
    className = '',
    testId
}) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    return (
        <Link
            to={to}
            className={`nav-item ${isActive ? 'active' : ''} ${className}`}
            data-testid={testId}
        >
            {icon && <span className="nav-icon">{icon}</span>}
            {children}
        </Link>
    );
};