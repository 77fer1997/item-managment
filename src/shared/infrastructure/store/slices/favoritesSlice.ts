import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface FavoritesState {
    favoriteIds: string[];
}

const initialState: FavoritesState = {
    favoriteIds: JSON.parse(localStorage.getItem('favorites') || '[]'),
};

export const favoritesSlice = createSlice({
    name: 'favorites',
    initialState,
    reducers: {
        addToFavorites: (state, action: PayloadAction<string>) => {
            if (!state.favoriteIds.includes(action.payload)) {
                state.favoriteIds.push(action.payload);
                localStorage.setItem('favorites', JSON.stringify(state.favoriteIds));
            }
        },
        removeFromFavorites: (state, action: PayloadAction<string>) => {
            state.favoriteIds = state.favoriteIds.filter(id => id !== action.payload);
            localStorage.setItem('favorites', JSON.stringify(state.favoriteIds));
        },
        toggleFavorite: (state, action: PayloadAction<string>) => {
            const articleId = action.payload;
            if (state.favoriteIds.includes(articleId)) {
                state.favoriteIds = state.favoriteIds.filter(id => id !== articleId);
            } else {
                state.favoriteIds.push(articleId);
            }
            localStorage.setItem('favorites', JSON.stringify(state.favoriteIds));
        },
        loadFavorites: (state) => {
            state.favoriteIds = JSON.parse(localStorage.getItem('favorites') || '[]');
        },
    },
});

export const {
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    loadFavorites,
} = favoritesSlice.actions;