import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { useArticlesList, useArticleById } from '../useArticleQueries';
import type { Article } from '../../../../domain/entities/Article';

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: { retry: false },
            mutations: { retry: false },
        },
    });

    return ({ children }: { children: React.ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
};

describe('useArticleQueries', () => {
    describe('useArticlesList', () => {
        it('fetches articles list successfully', async () => {
            const { result } = renderHook(
                () => useArticlesList({}, 1, 10),
                { wrapper: createWrapper() }
            );

            expect(result.current.isLoading).toBe(true);

            await waitFor(() => {
                expect(result.current.isSuccess).toBe(true);
            });

            expect(result.current.data).toBeDefined();
            expect(result.current.data?.articles).toBeInstanceOf(Array);
            expect(result.current.data?.total).toBeGreaterThanOrEqual(0);
        });

        it('applies filters correctly', async () => {
            const filters = { category: 'technology' };
            const { result } = renderHook(
                () => useArticlesList(filters, 1, 10),
                { wrapper: createWrapper() }
            );

            await waitFor(() => {
                expect(result.current.isSuccess).toBe(true);
            });

            // All returned articles should match the filter
            result.current.data?.articles.forEach((article: Article) => {
                expect(article.category).toBe('technology');
            });
        });

        it('handles pagination correctly', async () => {
            const { result: page1 } = renderHook(
                () => useArticlesList({}, 1, 2),
                { wrapper: createWrapper() }
            );

            const { result: page2 } = renderHook(
                () => useArticlesList({}, 2, 2),
                { wrapper: createWrapper() }
            );

            await waitFor(() => {
                expect(page1.current.isSuccess).toBe(true);
                expect(page2.current.isSuccess).toBe(true);
            });

            expect(page1.current.data?.page).toBe(1);
            expect(page2.current.data?.page).toBe(2);
            expect(page1.current.data?.limit).toBe(2);
            expect(page2.current.data?.limit).toBe(2);
        });
    });

    describe('useArticleById', () => {
        it('fetches single article successfully', async () => {
            const { result } = renderHook(
                () => useArticleById('1'),
                { wrapper: createWrapper() }
            );

            expect(result.current.isLoading).toBe(true);

            await waitFor(() => {
                expect(result.current.isSuccess).toBe(true);
            });

            expect(result.current.data).toBeDefined();
            expect(result.current.data?.id).toBe('1');
        });

        it('returns null for non-existent article', async () => {
            const { result } = renderHook(
                () => useArticleById('non-existent'),
                { wrapper: createWrapper() }
            );

            await waitFor(() => {
                expect(result.current.isSuccess).toBe(true);
            });

            expect(result.current.data).toBeNull();
        });

        it('does not fetch when id is empty', () => {
            const { result } = renderHook(
                () => useArticleById(''),
                { wrapper: createWrapper() }
            );

            expect(result.current.isLoading).toBe(false);
            expect(result.current.data).toBeUndefined();
        });
    });
});