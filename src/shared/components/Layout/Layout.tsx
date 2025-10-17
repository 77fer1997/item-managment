import React from 'react';
import { Header } from '../Header/Header';
import { Sidebar } from '../Sidebar/Sidebar';
import { NotificationContainer } from '../NotificationContainer/NotificationContainer';
import { useAppSelector } from '../../infrastructure/store/hooks';
import './Layout.css';

interface LayoutProps {
    children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    const { sidebarOpen } = useAppSelector((state) => state.ui);

    return (
        <div className="layout">
            <Header />
            <div className="layout-content">
                <Sidebar isOpen={sidebarOpen} />
                <main className={`main-content ${sidebarOpen ? 'sidebar-open' : ''}`}>
                    {children}
                </main>
            </div>
            <NotificationContainer />
        </div>
    );
};