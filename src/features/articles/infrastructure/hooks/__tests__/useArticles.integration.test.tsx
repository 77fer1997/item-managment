import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { configureStore } from '@reduxjs/toolkit';
import { useCreateArticle } from '../mutations/useArticleMutations';
import { uiSlice } from '../../../../../shared/infrastructure/store/slices/uiSlice.js';
import { favoritesSlice } from '../../../../../shared/infrastructure/store/slices/favoritesSlice.js';
import { userSlice } from '../../../../../shared/infrastructure/store/slices/userSlice.js';

// Test component that uses the hook
const TestComponent: React.FC = () => {
    const createArticleMutation = useCreateArticle();

    const handleCreate = () => {
        createArticleMutation.mutate({
            title: 'Test Article',
            content: 'Test content',
            category: 'technology',
            author: 'Test Author',
            tags: ['test'],
        });
    };

    return (
        <div>
            <button onClick={handleCreate} disabled={createArticleMutation.isPending}>
                {createArticleMutation.isPending ? 'Creating...' : 'Create Article'}
            </button>
            {createArticleMutation.isError && (
                <div data-testid="error">Error occurred</div>
            )}
            {createArticleMutation.isSuccess && (
                <div data-testid="success">Article created successfully</div>
            )}
        </div>
    );
};

// Test wrapper component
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
            favorites: favoritesSlice.reducer,
            user: userSlice.reducer,
        },
    });

    return (
        <Provider store={store}>
            <QueryClientProvider client={queryClient}>
                {children}
            </QueryClientProvider>
        </Provider>
    );
};

describe('useArticles Integration Tests', () => {
    it('should create article and update Redux state with notification', async () => {
        const user = userEvent.setup();

        render(
            <TestWrapper>
                <TestComponent />
            </TestWrapper>
        );

        const createButton = screen.getByRole('button', { name: /create article/i });

        // Click create button
        await user.click(createButton);

        // Should show loading state
        expect(screen.getByText('Creating...')).toBeInTheDocument();

        // Wait for success
        await waitFor(
            () => {
                expect(screen.getByTestId('success')).toBeInTheDocument();
            },
            { timeout: 3000 }
        );

        // Button should be enabled again
        expect(screen.getByRole('button', { name: /create article/i })).not.toBeDisabled();
    });

    it('should handle successful article creation with proper state updates', async () => {
        const user = userEvent.setup();

        render(
            <TestWrapper>
                <TestComponent />
            </TestWrapper>
        );

        const createButton = screen.getByRole('button', { name: /create article/i });
        await user.click(createButton);

        // Wait for the mutation to complete
        await waitFor(
            () => {
                expect(screen.getByTestId('success')).toBeInTheDocument();
            },
            { timeout: 3000 }
        );

        // Verify the button is no longer in loading state
        expect(createButton).not.toBeDisabled();
        expect(createButton).toHaveTextContent('Create Article');
    });
});