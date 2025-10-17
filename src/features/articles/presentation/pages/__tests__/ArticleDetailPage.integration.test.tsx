import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { configureStore } from '@reduxjs/toolkit';
import { ArticleDetailPage } from '../ArticleDetailPage';
import { uiSlice } from '../../../../../shared/infrastructure/store/slices/uiSlice';
import { userInteractionsSlice } from '../../../../../shared/infrastructure/store/slices/userInteractionsSlice';
import { ROUTES } from '../../../../../shared/constants';

const TestWrapper: React.FC<{ children: React.ReactNode }> = ({
    children
}) => {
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
                    <Routes>
                        <Route path="/articles/:id" element={children} />
                    </Routes>
                </BrowserRouter>
            </QueryClientProvider>
        </Provider>
    );
};

// Mock useNavigate
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useNavigate: () => mockNavigate,
    useParams: () => ({ id: '1' }),
}));

describe('ArticleDetailPage Integration', () => {
    beforeEach(() => {
        mockNavigate.mockClear();
    });

    it('renders article details correctly', async () => {
        render(
            <TestWrapper>
                <ArticleDetailPage />
            </TestWrapper>
        );

        // Should show loading initially
        expect(screen.getByText('Loading article...')).toBeInTheDocument();

        // Wait for article to load
        await waitFor(() => {
            expect(screen.queryByText('Loading article...')).not.toBeInTheDocument();
        });

        // Should display article content
        expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
        expect(screen.getByText(/By /)).toBeInTheDocument();
        expect(screen.getByText(/Published /)).toBeInTheDocument();
    });

    it('handles article rating interaction', async () => {
        const user = userEvent.setup();

        render(
            <TestWrapper>
                <ArticleDetailPage />
            </TestWrapper>
        );

        // Wait for article to load
        await waitFor(() => {
            expect(screen.queryByText('Loading article...')).not.toBeInTheDocument();
        });

        // Should show rating section
        expect(screen.getByText('Rate this article:')).toBeInTheDocument();

        // Click on 4th star to rate
        const stars = screen.getAllByRole('button');
        const fourthStar = stars.find(button =>
            button.getAttribute('aria-label') === 'Rate 4 stars'
        );

        if (fourthStar) {
            await user.click(fourthStar);

            // Should show loading state
            await waitFor(() => {
                expect(screen.getByText('Submitting rating...')).toBeInTheDocument();
            });

            // Should show success message after rating
            await waitFor(() => {
                expect(screen.getByText('Thank you for rating this article!')).toBeInTheDocument();
            });

            // Should show user's rating
            expect(screen.getByText('Your rating:')).toBeInTheDocument();
        }
    });

    it('handles favorite toggle interaction', async () => {
        const user = userEvent.setup();

        render(
            <TestWrapper>
                <ArticleDetailPage />
            </TestWrapper>
        );

        // Wait for article to load
        await waitFor(() => {
            expect(screen.queryByText('Loading article...')).not.toBeInTheDocument();
        });

        // Find and click favorite button
        const favoriteButton = screen.getByLabelText(/favorites/);
        expect(favoriteButton).toHaveTextContent('🤍'); // Initially not favorited

        await user.click(favoriteButton);

        // Should show favorited state
        await waitFor(() => {
            expect(favoriteButton).toHaveTextContent('❤️');
        });
    });

    it('handles article deletion', async () => {
        const user = userEvent.setup();

        // Mock window.confirm
        const mockConfirm = jest.spyOn(window, 'confirm').mockReturnValue(true);

        render(
            <TestWrapper>
                <ArticleDetailPage />
            </TestWrapper>
        );

        // Wait for article to load
        await waitFor(() => {
            expect(screen.queryByText('Loading article...')).not.toBeInTheDocument();
        });

        // Find and click delete button
        const deleteButton = screen.getByText('🗑️ Delete');
        await user.click(deleteButton);

        // Should show confirmation dialog
        expect(mockConfirm).toHaveBeenCalledWith('Are you sure you want to delete this article?');

        // Should navigate after successful deletion
        await waitFor(() => {
            expect(mockNavigate).toHaveBeenCalledWith(ROUTES.ARTICLES);
        });

        mockConfirm.mockRestore();
    });

    it('prevents rating after user has already rated', async () => {
        const user = userEvent.setup();

        render(
            <TestWrapper>
                <ArticleDetailPage />
            </TestWrapper>
        );

        // Wait for article to load
        await waitFor(() => {
            expect(screen.queryByText('Loading article...')).not.toBeInTheDocument();
        });

        // Rate the article first
        const stars = screen.getAllByRole('button');
        const thirdStar = stars.find(button =>
            button.getAttribute('aria-label') === 'Rate 3 stars'
        );

        if (thirdStar) {
            await user.click(thirdStar);

            // Wait for rating to complete
            await waitFor(() => {
                expect(screen.getByText('Your rating:')).toBeInTheDocument();
            });

            // Try to rate again - stars should be disabled
            const starsAfterRating = screen.getAllByRole('button');
            const starButtons = starsAfterRating.filter(button =>
                button.getAttribute('aria-label')?.includes('Rate')
            );

            starButtons.forEach(star => {
                expect(star).toBeDisabled();
            });
        }
    });

    it('shows error state when article not found', async () => {
        // Mock useParams to return non-existent ID
        jest.doMock('react-router-dom', () => ({
            ...jest.requireActual('react-router-dom'),
            useParams: () => ({ id: 'non-existent' }),
        }));

        render(
            <TestWrapper>
                <ArticleDetailPage />
            </TestWrapper>
        );

        // Should eventually show error message
        await waitFor(() => {
            expect(screen.getByText(/Article not found/)).toBeInTheDocument();
        });
    });
});