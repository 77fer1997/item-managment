import { renderHook, act } from '@testing-library/react';
import { useDebounce } from '../useDebounce';

// Mock timers
jest.useFakeTimers();

describe('useDebounce', () => {
    afterEach(() => {
        jest.clearAllTimers();
    });

    it('should return initial value immediately', () => {
        const { result } = renderHook(() => useDebounce('initial', 500));

        expect(result.current).toBe('initial');
    });

    it('should debounce value changes', () => {
        const { result, rerender } = renderHook(
            ({ value, delay }) => useDebounce(value, delay),
            { initialProps: { value: 'initial', delay: 500 } }
        );

        expect(result.current).toBe('initial');

        // Change value
        rerender({ value: 'updated', delay: 500 });

        // Should still be initial value before delay
        expect(result.current).toBe('initial');

        // Fast forward time by 250ms (less than delay)
        act(() => {
            jest.advanceTimersByTime(250);
        });

        // Should still be initial value
        expect(result.current).toBe('initial');

        // Fast forward time by remaining 250ms (total 500ms)
        act(() => {
            jest.advanceTimersByTime(250);
        });

        // Should now be updated value
        expect(result.current).toBe('updated');
    });

    it('should reset timer on rapid value changes', () => {
        const { result, rerender } = renderHook(
            ({ value, delay }) => useDebounce(value, delay),
            { initialProps: { value: 'initial', delay: 500 } }
        );

        // Change value multiple times rapidly
        rerender({ value: 'change1', delay: 500 });

        act(() => {
            jest.advanceTimersByTime(250);
        });

        rerender({ value: 'change2', delay: 500 });

        act(() => {
            jest.advanceTimersByTime(250);
        });

        // Should still be initial value (timer was reset)
        expect(result.current).toBe('initial');

        // Complete the delay
        act(() => {
            jest.advanceTimersByTime(500);
        });

        // Should be the latest value
        expect(result.current).toBe('change2');
    });

    it('should handle different delay values', () => {
        const { result, rerender } = renderHook(
            ({ value, delay }) => useDebounce(value, delay),
            { initialProps: { value: 'initial', delay: 1000 } }
        );

        rerender({ value: 'updated', delay: 1000 });

        // Should not update after 500ms
        act(() => {
            jest.advanceTimersByTime(500);
        });
        expect(result.current).toBe('initial');

        // Should update after full 1000ms
        act(() => {
            jest.advanceTimersByTime(500);
        });
        expect(result.current).toBe('updated');
    });

    it('should work with different data types', () => {
        // Test with numbers
        const { result: numberResult, rerender: numberRerender } = renderHook(
            ({ value, delay }) => useDebounce(value, delay),
            { initialProps: { value: 0, delay: 300 } }
        );

        numberRerender({ value: 42, delay: 300 });

        act(() => {
            jest.advanceTimersByTime(300);
        });

        expect(numberResult.current).toBe(42);

        // Test with objects
        const { result: objectResult, rerender: objectRerender } = renderHook(
            ({ value, delay }) => useDebounce(value, delay),
            { initialProps: { value: { name: 'initial' }, delay: 300 } }
        );

        const newObject = { name: 'updated' };
        objectRerender({ value: newObject, delay: 300 });

        act(() => {
            jest.advanceTimersByTime(300);
        });

        expect(objectResult.current).toBe(newObject);
    });
});