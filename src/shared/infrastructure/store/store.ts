import { configureStore } from '@reduxjs/toolkit';
import { uiSlice } from './slices/uiSlice.js';
import { favoritesSlice } from './slices/favoritesSlice.js';
import { userSlice } from './slices/userSlice.js';
import { userInteractionsSlice } from './slices/userInteractionsSlice.js';

export const store = configureStore({
    reducer: {
        ui: uiSlice.reducer,
        favorites: favoritesSlice.reducer,
        user: userSlice.reducer,
        userInteractions: userInteractionsSlice.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: ['persist/PERSIST'],
            },
        }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;