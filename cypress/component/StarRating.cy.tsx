import React from 'react';
import { StarRating } from '../../src/features/articles/presentation/components/StarRating/StarRating';

describe('StarRating Component', () => {
    it('should render with default props', () => {
        cy.mount(<StarRating rating={0} onRatingChange={() => { }} />);

        cy.get('[data-testid="star-rating"]').should('be.visible');
        cy.get('[data-testid^="star-"]').should('have.length', 5);
    });

    it('should display correct number of filled stars', () => {
        cy.mount(<StarRating rating={3.5} onRatingChange={() => { }} />);

        // First 3 stars should be filled
        cy.get('[data-testid="star-1"]').should('have.class', 'filled');
        cy.get('[data-testid="star-2"]').should('have.class', 'filled');
        cy.get('[data-testid="star-3"]').should('have.class', 'filled');

        // 4th star should be filled (component doesn't support half-filled based on implementation)
        cy.get('[data-testid="star-4"]').should('have.class', 'filled');

        // 5th star should be empty
        cy.get('[data-testid="star-5"]').should('not.have.class', 'filled');
    });

    it('should call onRatingChange when star is clicked', () => {
        const onRatingChange = cy.stub();
        cy.mount(<StarRating rating={2} onRatingChange={onRatingChange} />);

        cy.get('[data-testid="star-4"]').click();
        cy.then(() => {
            expect(onRatingChange).to.have.been.calledWith(4);
        });
    });

    it('should be read-only when specified', () => {
        const onRatingChange = cy.stub();
        cy.mount(<StarRating rating={3} onRatingChange={onRatingChange} readonly />);

        cy.get('[data-testid="star-rating"]').should('have.class', 'readonly');

        cy.get('[data-testid="star-5"]').click();
        cy.then(() => {
            // eslint-disable-next-line @typescript-eslint/no-unused-expressions
            expect(onRatingChange).not.to.have.been.called;
        });
    });

    it('should show hover effect on interactive stars', () => {
        cy.mount(<StarRating rating={2} onRatingChange={() => { }} />);

        cy.get('[data-testid="star-4"]').trigger('mouseenter');

        // Stars 1-4 should be filled on hover
        cy.get('[data-testid="star-1"]').should('have.class', 'filled');
        cy.get('[data-testid="star-2"]').should('have.class', 'filled');
        cy.get('[data-testid="star-3"]').should('have.class', 'filled');
        cy.get('[data-testid="star-4"]').should('have.class', 'filled');
        cy.get('[data-testid="star-5"]').should('not.have.class', 'filled');
    });

    it('should display rating value when readonly', () => {
        cy.mount(<StarRating rating={4.2} onRatingChange={() => { }} readonly />);

        cy.get('.rating-value').should('be.visible');
        cy.get('.rating-value').should('contain', '4.2');
    });

    it('should handle different sizes', () => {
        cy.mount(<StarRating rating={3} onRatingChange={() => { }} size="large" />);

        cy.get('[data-testid="star-rating"]').should('have.class', 'large');
    });

    it('should be accessible', () => {
        cy.mount(<StarRating rating={3} onRatingChange={() => { }} />);

        cy.get('[data-testid="star-rating"]').should('be.visible');

        cy.get('[data-testid^="star-"]').each(($star) => {
            cy.wrap($star).should('have.attr', 'aria-label');
            cy.wrap($star).should('have.attr', 'type', 'button');
        });
    });

    it('should show user rating when hasRated is true', () => {
        cy.mount(
            <StarRating
                rating={3}
                onRatingChange={() => { }}
                hasRated={true}
                userRating={4}
                showUserRating={true}
            />
        );

        cy.get('[data-testid="star-rating"]').should('have.class', 'user-rated');
        cy.get('.user-rating-text').should('be.visible');
        cy.get('.user-rating-text').should('contain', 'Your rating: 4/5');
    });

    it('should be disabled when hasRated is true', () => {
        const onRatingChange = cy.stub();
        cy.mount(
            <StarRating
                rating={3}
                onRatingChange={onRatingChange}
                hasRated={true}
            />
        );

        cy.get('[data-testid="star-5"]').click();
        cy.then(() => {
            // eslint-disable-next-line @typescript-eslint/no-unused-expressions
            expect(onRatingChange).not.to.have.been.called;
        });
    });
});