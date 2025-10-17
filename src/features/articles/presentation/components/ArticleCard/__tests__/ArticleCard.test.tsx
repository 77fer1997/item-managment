import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { configureStore } from '@reduxjs/toolkit';
import { ArticleCard } from '../ArticleCard';
import { uiSlice } from '../../../../../../shared/infrastructure/store/slices/uiSlice';
import { userInteractionsSlice } from '../../../../../../shared/infrastructure/store/slices/userInteractionsSlice';
import type { Article } from '../../../../domain/entities/Article';

const mockArticle: Article = {
    id: '1',
    title: 'Test Article',
    content: 'This is a test article content that should be truncated if it is too long for the card display.',
    category: 'technology',
    subcategory: 'web-dev',
    author: 'John Doe',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    rating: 4.5,
    ratingCount: 12,
    isFavorite: false,
    tags: ['react', 'testing', 'javascript', 'frontend', 'development']
};

const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: { retry: false },
            mutations: { retry: false },
        },
    });

    const store = configureStore({
        reducer: {
            ui: uiSlice.reducer,
            userInteractions: userInteractionsSlice.reducer,
        },
    });

    return (
        <Provider store={store}>
            <QueryClientProvider client={queryClient}>
                <BrowserRouter>
                    {children}
                </BrowserRouter>
            </QueryClientProvider>
        </Provider>
    );
};

describe('ArticleCard', () => {
    it('renders article information correctly', () => {
        render(
            <TestWrapper>
                <ArticleCard article={mockArticle} />
            </TestWrapper>
        );

        expect(screen.getByText('Test Article')).toBeInTheDocument();
        expect(screen.getByText('By John Doe')).toBeInTheDocument();
        expect(screen.getByText('technology')).toBeInTheDocument();
        expect(screen.getByText('web-dev')).toBeInTheDocument();
        expect(screen.getByText('(12)')).toBeInTheDocument();
    });

    it('truncates long content', () => {
        render(
            <TestWrapper>
                <ArticleCard article={mockArticle} />
            </TestWrapper>
        );

        const content = screen.getByText(/This is a test article content/);
        expect(content.textContent).toContain('...');
    });

    it('shows limited number of tags with more indicator', () => {
        render(
            <TestWrapper>
                <ArticleCard article={mockArticle} />
            </TestWrapper>
        );

        // Should show first 3 tags
        expect(screen.getByText('react')).toBeInTheDocument();
        expect(screen.getByText('testing')).toBeInTheDocument();
        expect(screen.getByText('javascript')).toBeInTheDocument();

        // Should show "+2 more" for remaining tags
        expect(screen.getByText('+2 more')).toBeInTheDocument();

        // Should not show the 4th and 5th tags directly
        expect(screen.queryByText('frontend')).not.toBeInTheDocument();
        expect(screen.queryByText('development')).not.toBeInTheDocument();
    });

    it('renders favorite button with correct state', () => {
        render(
            <TestWrapper>
                <ArticleCard article={mockArticle} />
            </TestWrapper>
        );

        const favoriteButton = screen.getByLabelText('Add to favorites');
        expect(favoriteButton).toBeInTheDocument();
        expect(favoriteButton).toHaveTextContent('🤍');
    });

    it('handles favorite toggle click', async () => {
        render(
            <TestWrapper>
                <ArticleCard article={mockArticle} />
            </TestWrapper>
        );

        const favoriteButton = screen.getByLabelText('Add to favorites');
        fireEvent.click(favoriteButton);

        // The button should be disabled while processing
        expect(favoriteButton).toBeDisabled();
    });

    it('renders article link correctly', () => {
        render(
            <TestWrapper>
                <ArticleCard article={mockArticle} />
            </TestWrapper>
        );

        const articleLink = screen.getByRole('link');
        expect(articleLink).toHaveAttribute('href', '/articles/1');
    });

    it('renders star rating as readonly', () => {
        render(
            <TestWrapper>
                <ArticleCard article={mockArticle} />
            </TestWrapper>
        );

        const stars = screen.getAllByRole('button');
        // First 5 buttons should be stars, last one is favorite button
        const starButtons = stars.slice(0, 5);

        starButtons.forEach(star => {
            expect(star).toBeDisabled();
        });
    });

    it('handles article without subcategory', () => {
        const articleWithoutSubcategory = { ...mockArticle, subcategory: undefined };

        render(
            <TestWrapper>
                <ArticleCard article={articleWithoutSubcategory} />
            </TestWrapper>
        );

        expect(screen.getByText('technology')).toBeInTheDocument();
        expect(screen.queryByText('web-dev')).not.toBeInTheDocument();
    });

    it('handles article without tags', () => {
        const articleWithoutTags = { ...mockArticle, tags: [] };

        render(
            <TestWrapper>
                <ArticleCard article={articleWithoutTags} />
            </TestWrapper>
        );

        expect(screen.queryByText('react')).not.toBeInTheDocument();
        expect(screen.queryByText('+2 more')).not.toBeInTheDocument();
    });
});