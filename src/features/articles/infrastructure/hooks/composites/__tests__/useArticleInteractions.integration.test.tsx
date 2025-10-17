import { renderHook, act, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { configureStore } from '@reduxjs/toolkit';
import React from 'react';
import { useArticleInteractions } from '../useArticleInteractions';
import { uiSlice } from '../../../../../../shared/infrastructure/store/slices/uiSlice';
import { userInteractionsSlice } from '../../../../../../shared/infrastructure/store/slices/userInteractionsSlice';

const createWrapper = () => {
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

    return ({ children }: { children: React.ReactNode }) => (
        <Provider store={store}>
            <QueryClientProvider client={queryClient}>
                {children}
            </QueryClientProvider>
        </Provider>
    );
};

describe('useArticleInteractions Integration', () => {
    const articleId = 'test-article-1';

    it('initializes with default interaction state', () => {
        const { result } = renderHook(
            () => useArticleInteractions(articleId),
            { wrapper: createWrapper() }
        );

        expect(result.current.hasRated).toBe(false);
        expect(result.current.userRating).toBeUndefined();
        expect(result.current.isFavorite).toBe(false);
        expect(result.current.isLoading).toBe(false);
        expect(result.current.hasError).toBe(false);
    });

    it('handles article rating flow', async () => {
        const { result } = renderHook(
            () => useArticleInteractions(articleId),
            { wrapper: createWrapper() }
        );

        // Initially should not be rated
        expect(result.current.hasRated).toBe(false);

        // Rate the article
        act(() => {
            result.current.rateArticle(5);
        });

        // Should show loading state
        expect(result.current.isRating).toBe(true);
        expect(result.current.isLoading).toBe(true);

        // Wait for rating to complete
        await waitFor(() => {
            expect(result.current.isRating).toBe(false);
        });

        // Should update state after rating
        expect(result.current.hasRated).toBe(true);
        expect(result.current.userRating).toBe(5);
    });

    it('prevents multiple ratings for same article', async () => {
        const { result } = renderHook(
            () => useArticleInteractions(articleId),
            { wrapper: createWrapper() }
        );

        // Rate the article first time
        act(() => {
            result.current.rateArticle(4);
        });

        await waitFor(() => {
            expect(result.current.hasRated).toBe(true);
        });

        // Try to rate again - should not trigger new rating
        const initialRating = result.current.userRating;

        act(() => {
            result.current.rateArticle(2);
        });

        // Rating should remain the same
        expect(result.current.userRating).toBe(initialRating);
    });

    it('handles favorite toggle flow', async () => {
        const { result } = renderHook(
            () => useArticleInteractions(articleId),
            { wrapper: createWrapper() }
        );

        // Initially should not be favorite
        expect(result.current.isFavorite).toBe(false);

        // Toggle favorite
        act(() => {
            result.current.toggleFavorite();
        });

        // Should show loading state
        expect(result.current.isTogglingFavorite).toBe(true);
        expect(result.current.isLoading).toBe(true);

        // Wait for toggle to complete
        await waitFor(() => {
            expect(result.current.isTogglingFavorite).toBe(false);
        });

        // Should update favorite state
        expect(result.current.isFavorite).toBe(true);

        // Toggle again to unfavorite
        act(() => {
            result.current.toggleFavorite();
        });

        await waitFor(() => {
            expect(result.current.isTogglingFavorite).toBe(false);
        });

        expect(result.current.isFavorite).toBe(false);
    });

    it('handles concurrent rating and favorite operations', async () => {
        const { result } = renderHook(
            () => useArticleInteractions(articleId),
            { wrapper: createWrapper() }
        );

        // Trigger both operations simultaneously
        act(() => {
            result.current.rateArticle(3);
            result.current.toggleFavorite();
        });

        // Both should show loading
        expect(result.current.isRating).toBe(true);
        expect(result.current.isTogglingFavorite).toBe(true);
        expect(result.current.isLoading).toBe(true);

        // Wait for both to complete
        await waitFor(() => {
            expect(result.current.isLoading).toBe(false);
        });

        // Both operations should have succeeded
        expect(result.current.hasRated).toBe(true);
        expect(result.current.userRating).toBe(3);
        expect(result.current.isFavorite).toBe(true);
    });

    it('provides error states for failed operations', async () => {
        // This test would require mocking the repository to throw errors
        // For now, we'll test the error state structure
        const { result } = renderHook(
            () => useArticleInteractions(articleId),
            { wrapper: createWrapper() }
        );

        expect(result.current.ratingError).toBeNull();
        expect(result.current.favoriteError).toBeNull();
        expect(result.current.hasError).toBe(false);
    });
});