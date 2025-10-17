import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { NavItem } from '../NavItem';

const renderWithRouter = (component: React.ReactElement) => {
    return render(
        <BrowserRouter>
            {component}
        </BrowserRouter>
    );
};

describe('NavItem', () => {
    it('renders with text and icon', () => {
        renderWithRouter(
            <NavItem to="/test" icon="🔥">
                Test Link
            </NavItem>
        );

        expect(screen.getByText('Test Link')).toBeInTheDocument();
        expect(screen.getByText('🔥')).toBeInTheDocument();
    });

    it('renders without icon', () => {
        renderWithRouter(
            <NavItem to="/test">
                Test Link
            </NavItem>
        );

        expect(screen.getByText('Test Link')).toBeInTheDocument();
        expect(screen.queryByText('🔥')).not.toBeInTheDocument();
    });

    it('applies correct href', () => {
        renderWithRouter(
            <NavItem to="/articles">
                Articles
            </NavItem>
        );

        const link = screen.getByRole('link');
        expect(link).toHaveAttribute('href', '/articles');
    });

    it('applies additional className', () => {
        renderWithRouter(
            <NavItem to="/test" className="custom-class">
                Test
            </NavItem>
        );

        const link = screen.getByRole('link');
        expect(link).toHaveClass('nav-item', 'custom-class');
    });
});