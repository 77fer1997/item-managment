import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { NavigationSection } from '../NavigationSection';
import { ROUTES } from '../../../../../constants';

const renderWithRouter = (component: React.ReactElement) => {
    return render(
        <BrowserRouter>
            {component}
        </BrowserRouter>
    );
};

describe('NavigationSection', () => {
    it('renders navigation title', () => {
        renderWithRouter(<NavigationSection />);

        expect(screen.getByText('Navigation')).toBeInTheDocument();
    });

    it('renders all navigation links', () => {
        renderWithRouter(<NavigationSection />);

        expect(screen.getByText('All Articles')).toBeInTheDocument();
        expect(screen.getByText('Categories Overview')).toBeInTheDocument();
        expect(screen.getByText('Create Article')).toBeInTheDocument();
    });

    it('renders correct hrefs for navigation links', () => {
        renderWithRouter(<NavigationSection />);

        const links = screen.getAllByRole('link');
        expect(links[0]).toHaveAttribute('href', ROUTES.ARTICLES);
        expect(links[1]).toHaveAttribute('href', ROUTES.CATEGORIES);
        expect(links[2]).toHaveAttribute('href', ROUTES.ARTICLES_NEW);
    });

    it('renders icons for navigation items', () => {
        renderWithRouter(<NavigationSection />);

        expect(screen.getByText('📄')).toBeInTheDocument();
        expect(screen.getByText('📁')).toBeInTheDocument();
        expect(screen.getByText('➕')).toBeInTheDocument();
    });
});