import React from 'react';
import { NavigationSection, CategoriesSection } from './components';
import './Sidebar.css';

interface SidebarProps {
    isOpen: boolean;
}

/**
 * Main Sidebar component that orchestrates navigation sections
 * Follows Single Responsibility Principle by delegating specific navigation areas to specialized components
 */
export const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
    return (
        <aside className={`sidebar ${isOpen ? 'open' : ''}`} data-testid="sidebar">
            <nav className="sidebar-nav">
                <NavigationSection />
                <CategoriesSection />
            </nav>
        </aside>
    );
};