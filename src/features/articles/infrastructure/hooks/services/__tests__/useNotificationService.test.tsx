import { renderHook } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import React from 'react';
import { useNotificationService } from '../useNotificationService';
import { uiSlice } from '../../../../../../shared/infrastructure/store/slices/uiSlice';

const createWrapper = () => {
    const store = configureStore({
        reducer: {
            ui: uiSlice.reducer,
        },
    });

    return ({ children }: { children: React.ReactNode }) => (
        <Provider store={store}>
            {children}
        </Provider>
    );
};

describe('useNotificationService', () => {
    it('provides all notification methods', () => {
        const { result } = renderHook(
            () => useNotificationService(),
            { wrapper: createWrapper() }
        );

        expect(result.current.showSuccessNotification).toBeInstanceOf(Function);
        expect(result.current.showErrorNotification).toBeInstanceOf(Function);
        expect(result.current.showWarningNotification).toBeInstanceOf(Function);
        expect(result.current.showInfoNotification).toBeInstanceOf(Function);
    });

    it('dispatches success notification', () => {
        const store = configureStore({
            reducer: {
                ui: uiSlice.reducer,
            },
        });

        const wrapper = ({ children }: { children: React.ReactNode }) => (
            <Provider store={store}>
                {children}
            </Provider>
        );

        const { result } = renderHook(
            () => useNotificationService(),
            { wrapper }
        );

        result.current.showSuccessNotification('Test success message');

        const state = store.getState();
        expect(state.ui.notifications).toHaveLength(1);
        expect(state.ui.notifications[0].type).toBe('success');
        expect(state.ui.notifications[0].message).toBe('Test success message');
    });

    it('dispatches error notification', () => {
        const store = configureStore({
            reducer: {
                ui: uiSlice.reducer,
            },
        });

        const wrapper = ({ children }: { children: React.ReactNode }) => (
            <Provider store={store}>
                {children}
            </Provider>
        );

        const { result } = renderHook(
            () => useNotificationService(),
            { wrapper }
        );

        result.current.showErrorNotification('Test error message');

        const state = store.getState();
        expect(state.ui.notifications).toHaveLength(1);
        expect(state.ui.notifications[0].type).toBe('error');
        expect(state.ui.notifications[0].message).toBe('Test error message');
    });
});