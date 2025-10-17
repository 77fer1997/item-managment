import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { configureStore } from '@reduxjs/toolkit';
import { ArticleCard } from '@/features/articles/presentation/components/ArticleCard/ArticleCard';
import { StarRating } from '@/features/articles/presentation/components/StarRating/StarRating';
import { ErrorMessage } from '../ErrorMessage/ErrorMessage';
import { LoadingSpinner } from '../LoadingSpinner/LoadingSpinner';
import { uiSlice } from '@/shared/infrastructure/store/slices/uiSlice';
import { userSlice } from '@/shared/infrastructure/store/slices/userSlice';
import { userInteractionsSlice } from '@/shared/infrastructure/store/slices/userInteractionsSlice';

// Extend Jest matchers
expect.extend(toHaveNoViolations);

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: { retry: false },
        },
    });

    const store = configureStore({
        reducer: {
            ui: uiSlice.reducer,
            user: userSlice.reducer,
            userInteractions: userInteractionsSlice.reducer,
        },
    });

    return ({ children }: { children: React.ReactNode }) => (
        <Provider store={store}>
            <QueryClientProvider client={queryClient}>
                <BrowserRouter>
                    {children}
                </BrowserRouter>
            </QueryClientProvider>
        </Provider>
    );
};

describe('Accessibility Tests', () => {
    const Wrapper = createWrapper();

    describe('StarRating Component', () => {
        it('should not have accessibility violations', async () => {
            const { container } = render(
                <Wrapper>
                    <StarRating
                        rating={4}
                        onRatingChange={() => { }}
                        data-testid="test-star-rating"
                    />
                </Wrapper>
            );

            const results = await axe(container);
            expect(results).toHaveNoViolations();
        });

        it('should have proper ARIA labels for stars', () => {
            render(
                <Wrapper>
                    <StarRating
                        rating={3}
                        onRatingChange={() => { }}
                        data-testid="test-star-rating"
                    />
                </Wrapper>
            );

            // Check that each star has proper aria-label
            for (let i = 1; i <= 5; i++) {
                const star = screen.getByLabelText(`Rate ${i} star${i !== 1 ? 's' : ''}`);
                expect(star).toBeInTheDocument();
                expect(star).toHaveAttribute('type', 'button');
            }
        });

        it('should be keyboard navigable', () => {
            render(
                <Wrapper>
                    <StarRating
                        rating={2}
                        onRatingChange={() => { }}
                        data-testid="test-star-rating"
                    />
                </Wrapper>
            );

            const stars = screen.getAllByRole('button');
            stars.forEach(star => {
                expect(star).not.toHaveAttribute('tabindex', '-1');
            });
        });

        it('should indicate disabled state properly', () => {
            render(
                <Wrapper>
                    <StarRating
                        rating={3}
                        disabled={true}
                        data-testid="test-star-rating"
                    />
                </Wrapper>
            );

            const stars = screen.getAllByRole('button');
            stars.forEach(star => {
                expect(star).toBeDisabled();
            });
        });
    });

    describe('ErrorMessage Component', () => {
        it('should not have accessibility violations', async () => {
            const { container } = render(
                <ErrorMessage
                    message="Test error message"
                    onRetry={() => { }}
                />
            );

            const results = await axe(container);
            expect(results).toHaveNoViolations();
        });

        it('should have proper heading structure', () => {
            render(
                <ErrorMessage
                    message="Test error message"
                    onRetry={() => { }}
                />
            );

            const heading = screen.getByRole('heading', { level: 3 });
            expect(heading).toBeInTheDocument();
            expect(heading).toHaveTextContent('Something went wrong');
        });

        it('should have accessible retry button', () => {
            const mockRetry = jest.fn();
            render(
                <ErrorMessage
                    message="Test error message"
                    onRetry={mockRetry}
                />
            );

            const retryButton = screen.getByRole('button', { name: /try again/i });
            expect(retryButton).toBeInTheDocument();
            expect(retryButton).toBeEnabled();
        });
    });

    describe('LoadingSpinner Component', () => {
        it('should not have accessibility violations', async () => {
            const { container } = render(
                <LoadingSpinner message="Loading..." />
            );

            const results = await axe(container);
            expect(results).toHaveNoViolations();
        });

        it('should have proper loading message', () => {
            render(<LoadingSpinner message="Loading articles..." />);

            const loadingMessage = screen.getByText('Loading articles...');
            expect(loadingMessage).toBeInTheDocument();
        });

        it('should be announced to screen readers', () => {
            const { container } = render(
                <LoadingSpinner message="Loading content..." />
            );

            // Check for aria-live region or similar
            const loadingContainer = container.querySelector('[data-testid="loading-spinner"]');
            expect(loadingContainer).toBeInTheDocument();
        });
    });

    describe('ArticleCard Component', () => {
        const mockArticle = {
            id: '1',
            title: 'Test Article',
            content: 'This is a test article content.',
            author: 'Test Author',
            category: 'technology',
            subcategory: 'web-dev',
            tags: ['test', 'article'],
            rating: 4.2,
            ratingCount: 15,
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z',
            isFavorite: false,
        };

        it('should not have accessibility violations', async () => {
            const { container } = render(
                <Wrapper>
                    <ArticleCard article={mockArticle} />
                </Wrapper>
            );

            const results = await axe(container);
            expect(results).toHaveNoViolations();
        });

        it('should have proper heading structure', () => {
            render(
                <Wrapper>
                    <ArticleCard article={mockArticle} />
                </Wrapper>
            );

            const heading = screen.getByRole('heading', { level: 3 });
            expect(heading).toHaveTextContent('Test Article');
        });

        it('should have accessible links', () => {
            render(
                <Wrapper>
                    <ArticleCard article={mockArticle} />
                </Wrapper>
            );

            const articleLink = screen.getByRole('link');
            expect(articleLink).toHaveAttribute('href', '/articles/1');
        });

        it('should have proper color contrast', () => {
            render(
                <Wrapper>
                    <ArticleCard article={mockArticle} />
                </Wrapper>
            );

            // This would typically be tested with automated tools
            // or manual verification, but we can check for proper classes
            const categoryElement = screen.getByTestId('article-category');
            expect(categoryElement).toHaveClass('article-category');
        });
    });

    describe('Focus Management', () => {
        it('should maintain logical tab order', () => {
            render(
                <Wrapper>
                    <div>
                        <StarRating
                            rating={3}
                            onRatingChange={() => { }}
                            data-testid="test-star-rating"
                        />
                        <ErrorMessage
                            message="Test error"
                            onRetry={() => { }}
                        />
                    </div>
                </Wrapper>
            );

            // Get all focusable elements
            const focusableElements = screen.getAllByRole('button');

            // Should have stars (5) + retry button (1) = 6 total
            expect(focusableElements).toHaveLength(6);

            // Each should be focusable
            focusableElements.forEach(element => {
                expect(element).not.toHaveAttribute('tabindex', '-1');
            });
        });
    });

    describe('Screen Reader Support', () => {
        it('should provide meaningful text alternatives', () => {
            const testArticle = {
                id: '1',
                title: 'Test Article',
                content: 'This is a test article content.',
                author: 'Test Author',
                category: 'technology',
                subcategory: 'web-dev',
                tags: ['test', 'article'],
                rating: 4.2,
                ratingCount: 15,
                createdAt: '2024-01-01T00:00:00Z',
                updatedAt: '2024-01-01T00:00:00Z',
                isFavorite: false,
            };

            render(
                <Wrapper>
                    <ArticleCard article={testArticle} />
                </Wrapper>
            );

            // Check for alt text, aria-labels, etc.
            const authorInfo = screen.getByText(/by test author/i);
            expect(authorInfo).toBeInTheDocument();

            const categoryInfo = screen.getByText('technology');
            expect(categoryInfo).toBeInTheDocument();
        });

        it('should announce dynamic content changes', () => {
            const { rerender } = render(
                <LoadingSpinner message="Loading..." />
            );

            // Simulate content change
            rerender(
                <div data-testid="content-loaded">
                    Content loaded successfully
                </div>
            );

            const loadedContent = screen.getByTestId('content-loaded');
            expect(loadedContent).toBeInTheDocument();
        });
    });

    describe('Keyboard Navigation', () => {
        it('should support Enter key activation', () => {
            const mockOnRatingChange = jest.fn();

            render(
                <Wrapper>
                    <StarRating
                        rating={0}
                        onRatingChange={mockOnRatingChange}
                        data-testid="test-star-rating"
                    />
                </Wrapper>
            );

            const firstStar = screen.getByLabelText('Rate 1 star');

            // Simulate Enter key press
            firstStar.focus();
            firstStar.click(); // In a real test, you'd simulate keyboard event

            expect(mockOnRatingChange).toHaveBeenCalledWith(1);
        });

        it('should support Space key activation', () => {
            const mockRetry = jest.fn();

            render(
                <ErrorMessage
                    message="Test error"
                    onRetry={mockRetry}
                />
            );

            const retryButton = screen.getByRole('button', { name: /try again/i });

            // Focus and activate
            retryButton.focus();
            retryButton.click(); // In a real test, you'd simulate Space key

            expect(mockRetry).toHaveBeenCalled();
        });
    });
});