import React from 'react';
import { StarRating } from '../../src/features/articles/presentation/components/StarRating/StarRating';

describe('StarRating Component', () => {
    it('should render with default props', () => {
        cy.mount(<StarRating rating={0} onRate={() => { }} />);

        cy.get('[data-testid="star-rating"]').should('be.visible');
        cy.get('[data-testid^="star-"]').should('have.length', 5);
    });

    it('should display correct number of filled stars', () => {
        cy.mount(<StarRating rating={3.5} onRate={() => { }} />);

        // First 3 stars should be filled
        cy.get('[data-testid="star-1"]').should('have.class', 'filled');
        cy.get('[data-testid="star-2"]').should('have.class', 'filled');
        cy.get('[data-testid="star-3"]').should('have.class', 'filled');

        // 4th star should be half-filled
        cy.get('[data-testid="star-4"]').should('have.class', 'half-filled');

        // 5th star should be empty
        cy.get('[data-testid="star-5"]').should('not.have.class', 'filled');
        cy.get('[data-testid="star-5"]').should('not.have.class', 'half-filled');
    });

    it('should call onRate when star is clicked', () => {
        const onRate = cy.stub();
        cy.mount(<StarRating rating={2} onRate={onRate} />);

        cy.get('[data-testid="star-4"]').click();
        cy.then(() => {
            expect(onRate).to.have.been.calledWith(4);
        });
    });

    it('should be read-only when specified', () => {
        const onRate = cy.stub();
        cy.mount(<StarRating rating={3} onRate={onRate} readOnly />);

        cy.get('[data-testid="star-rating"]').should('have.class', 'read-only');

        cy.get('[data-testid="star-5"]').click();
        cy.then(() => {
            expect(onRate).not.to.have.been.called;
        });
    });

    it('should show hover effect on interactive stars', () => {
        cy.mount(<StarRating rating={2} onRate={() => { }} />);

        cy.get('[data-testid="star-4"]').trigger('mouseover');

        // Stars 1-4 should have hover class
        cy.get('[data-testid="star-1"]').should('have.class', 'hover');
        cy.get('[data-testid="star-2"]').should('have.class', 'hover');
        cy.get('[data-testid="star-3"]').should('have.class', 'hover');
        cy.get('[data-testid="star-4"]').should('have.class', 'hover');
        cy.get('[data-testid="star-5"]').should('not.have.class', 'hover');
    });

    it('should display rating count when provided', () => {
        cy.mount(<StarRating rating={4.2} ratingCount={15} onRate={() => { }} />);

        cy.get('[data-testid="rating-count"]').should('be.visible');
        cy.get('[data-testid="rating-count"]').should('contain', '15');
    });

    it('should handle different sizes', () => {
        cy.mount(<StarRating rating={3} onRate={() => { }} size="large" />);

        cy.get('[data-testid="star-rating"]').should('have.class', 'large');
    });

    it('should be accessible', () => {
        cy.mount(<StarRating rating={3} onRate={() => { }} />);

        cy.get('[data-testid="star-rating"]').should('have.attr', 'role', 'radiogroup');
        cy.get('[data-testid="star-rating"]').should('have.attr', 'aria-label');

        cy.get('[data-testid^="star-"]').each(($star, index) => {
            cy.wrap($star).should('have.attr', 'role', 'radio');
            cy.wrap($star).should('have.attr', 'aria-label');
        });
    });
});