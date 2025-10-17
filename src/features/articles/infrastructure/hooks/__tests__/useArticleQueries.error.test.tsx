import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { useArticleById, useArticlesList } from '../queries/useArticleQueries';
// MockArticleRepository is mocked below
import { uiSlice } from '@/shared/infrastructure/store/slices/uiSlice';
import { userSlice } from '@/shared/infrastructure/store/slices/userSlice';
import { userInteractionsSlice } from '@/shared/infrastructure/store/slices/userInteractionsSlice';

// Mock the repository to simulate errors
const mockRepository = {
    getById: jest.fn(),
    getAll: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
};

jest.mock('../../api/MockArticleRepository', () => ({
    MockArticleRepository: mockRepository
}));

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false, // Disable retry for testing
                gcTime: 0,
            },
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
                {children}
            </QueryClientProvider>
        </Provider>
    );
};

describe('useArticleQueries Error Handling', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('useArticleById', () => {
        it('should handle 404 error when article not found', async () => {
            const error = new Error('Article not found');
            (error as any).status = 404;
            mockRepository.getById.mockRejectedValue(error);

            const { result } = renderHook(
                () => useArticleById('nonexistent-id'),
                { wrapper: createWrapper() }
            );

            await waitFor(() => {
                expect(result.current.isError).toBe(true);
            });

            expect(result.current.error).toBeDefined();
            expect(result.current.error?.message).toBe('Article not found');
            expect(result.current.data).toBeUndefined();
        });

        it('should handle network timeout error', async () => {
            const timeoutError = new Error('Request timeout');
            (timeoutError as any).code = 'TIMEOUT';
            mockRepository.getById.mockRejectedValue(timeoutError);

            const { result } = renderHook(
                () => useArticleById('timeout-test'),
                { wrapper: createWrapper() }
            );

            await waitFor(() => {
                expect(result.current.isError).toBe(true);
            });

            expect(result.current.error?.message).toBe('Request timeout');
        });

        it('should handle server error (500)', async () => {
            const serverError = new Error('Internal server error');
            (serverError as any).status = 500;
            mockRepository.getById.mockRejectedValue(serverError);

            const { result } = renderHook(
                () => useArticleById('server-error-test'),
                { wrapper: createWrapper() }
            );

            await waitFor(() => {
                expect(result.current.isError).toBe(true);
            });

            expect(result.current.error?.message).toBe('Internal server error');
        });

        it('should handle malformed response data', async () => {
            const parseError = new Error('Invalid JSON response');
            (parseError as any).name = 'SyntaxError';
            mockRepository.getById.mockRejectedValue(parseError);

            const { result } = renderHook(
                () => useArticleById('parse-error-test'),
                { wrapper: createWrapper() }
            );

            await waitFor(() => {
                expect(result.current.isError).toBe(true);
            });

            expect(result.current.error?.message).toBe('Invalid JSON response');
        });
    });

    describe('useArticlesList', () => {
        it('should handle network disconnection', async () => {
            const networkError = new Error('Network error');
            (networkError as any).code = 'NETWORK_ERROR';
            mockRepository.getAll.mockRejectedValue(networkError);

            const { result } = renderHook(
                () => useArticlesList({}, 1, 10),
                { wrapper: createWrapper() }
            );

            await waitFor(() => {
                expect(result.current.isError).toBe(true);
            });

            expect(result.current.error?.message).toBe('Network error');
            expect(result.current.data).toBeUndefined();
        });

        it('should handle rate limiting (429)', async () => {
            const rateLimitError = new Error('Too many requests');
            (rateLimitError as any).status = 429;
            mockRepository.getAll.mockRejectedValue(rateLimitError);

            const { result } = renderHook(
                () => useArticlesList({}, 1, 10),
                { wrapper: createWrapper() }
            );

            await waitFor(() => {
                expect(result.current.isError).toBe(true);
            });

            expect(result.current.error?.message).toBe('Too many requests');
        });

        it('should handle empty response gracefully', async () => {
            // Simulate empty response that should be handled gracefully
            mockRepository.getAll.mockResolvedValue({
                articles: [],
                total: 0,
                page: 1,
                totalPages: 0,
                hasNextPage: false,
                hasPreviousPage: false
            });

            const { result } = renderHook(
                () => useArticlesList({}, 1, 10),
                { wrapper: createWrapper() }
            );

            await waitFor(() => {
                expect(result.current.isSuccess).toBe(true);
            });

            expect(result.current.data?.articles).toEqual([]);
            expect(result.current.data?.total).toBe(0);
            expect(result.current.isError).toBe(false);
        });

        it('should handle invalid filter parameters', async () => {
            const validationError = new Error('Invalid filter parameters');
            (validationError as any).status = 400;
            mockRepository.getAll.mockRejectedValue(validationError);

            const invalidFilters = { category: 'invalid-category' };

            const { result } = renderHook(
                () => useArticlesList(invalidFilters, 1, 10),
                { wrapper: createWrapper() }
            );

            await waitFor(() => {
                expect(result.current.isError).toBe(true);
            });

            expect(result.current.error?.message).toBe('Invalid filter parameters');
        });

        it('should handle concurrent request conflicts', async () => {
            const conflictError = new Error('Concurrent modification detected');
            (conflictError as any).status = 409;
            mockRepository.getAll.mockRejectedValue(conflictError);

            const { result } = renderHook(
                () => useArticlesList({}, 1, 10),
                { wrapper: createWrapper() }
            );

            await waitFor(() => {
                expect(result.current.isError).toBe(true);
            });

            expect(result.current.error?.message).toBe('Concurrent modification detected');
        });
    });

    describe('Error Recovery', () => {
        it('should recover from error when refetch is called', async () => {
            // First, simulate an error
            const error = new Error('Temporary error');
            mockRepository.getById.mockRejectedValueOnce(error);

            const { result } = renderHook(
                () => useArticleById('recovery-test'),
                { wrapper: createWrapper() }
            );

            await waitFor(() => {
                expect(result.current.isError).toBe(true);
            });

            // Then simulate successful response
            const mockArticle = {
                id: 'recovery-test',
                title: 'Recovery Test Article',
                content: 'This article tests error recovery',
                author: 'Test Author',
                category: 'technology',
                tags: ['test'],
                rating: 4.5,
                ratingCount: 10,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            mockRepository.getById.mockResolvedValue(mockArticle);

            // Trigger refetch
            await result.current.refetch();

            await waitFor(() => {
                expect(result.current.isSuccess).toBe(true);
            });

            expect(result.current.data).toEqual(mockArticle);
            expect(result.current.isError).toBe(false);
        });
    });
});