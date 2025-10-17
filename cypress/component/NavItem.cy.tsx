import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { NavItem } from '../../src/shared/components/Sidebar/components/NavItem/NavItem';

const NavItemWithRouter: React.FC<{ to: string; icon?: string; children: React.ReactNode }> = ({
    to,
    icon,
    children
}) => (
    <BrowserRouter>
        <NavItem to={to} icon={icon}>
            {children}
        </NavItem>
    </BrowserRouter>
);

describe('NavItem Component', () => {
    it('should render with text and icon', () => {
        cy.mount(
            <NavItemWithRouter to="/test" icon="🔥">
                Test Link
            </NavItemWithRouter>
        );

        cy.get('[data-testid="nav-item"]').should('be.visible');
        cy.get('[data-testid="nav-item"]').should('contain', 'Test Link');
        cy.get('[data-testid="nav-icon"]').should('contain', '🔥');
    });

    it('should render without icon', () => {
        cy.mount(
            <NavItemWithRouter to="/test">
                Test Link
            </NavItemWithRouter>
        );

        cy.get('[data-testid="nav-item"]').should('contain', 'Test Link');
        cy.get('[data-testid="nav-icon"]').should('not.exist');
    });

    it('should have correct href attribute', () => {
        cy.mount(
            <NavItemWithRouter to="/articles">
                Articles
            </NavItemWithRouter>
        );

        cy.get('[data-testid="nav-item"]').should('have.attr', 'href', '/articles');
    });

    it('should apply additional className', () => {
        cy.mount(
            <BrowserRouter>
                <NavItem to="/test" className="custom-class">
                    Test
                </NavItem>
            </BrowserRouter>
        );

        cy.get('[data-testid="nav-item"]').should('have.class', 'nav-item');
        cy.get('[data-testid="nav-item"]').should('have.class', 'custom-class');
    });

    it('should be clickable', () => {
        cy.mount(
            <NavItemWithRouter to="/test">
                Clickable Link
            </NavItemWithRouter>
        );

        cy.get('[data-testid="nav-item"]').should('not.be.disabled');
        cy.get('[data-testid="nav-item"]').click();

        // Should navigate (URL would change in real app)
        cy.url().should('include', '/test');
    });

    it('should have proper accessibility attributes', () => {
        cy.mount(
            <NavItemWithRouter to="/test">
                Accessible Link
            </NavItemWithRouter>
        );

        cy.get('[data-testid="nav-item"]').should('have.attr', 'role', 'link');
        cy.get('[data-testid="nav-item"]').should('be.visible');
    });

    it('should handle long text gracefully', () => {
        const longText = 'This is a very long navigation item text that should be handled gracefully';

        cy.mount(
            <NavItemWithRouter to="/test">
                {longText}
            </NavItemWithRouter>
        );

        cy.get('[data-testid="nav-item"]').should('contain', longText);
        cy.get('[data-testid="nav-item"]').should('be.visible');
    });
});