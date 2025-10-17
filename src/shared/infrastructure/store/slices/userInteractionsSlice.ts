import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface UserInteraction {
    articleId: string;
    hasRated: boolean;
    userRating?: number;
    isFavorite: boolean;
    ratedAt?: string;
    favoritedAt?: string;
}

export interface UserInteractionsState {
    interactions: Record<string, UserInteraction>;
}

const loadInteractionsFromStorage = (): Record<string, UserInteraction> => {
    try {
        const stored = localStorage.getItem('userInteractions');
        return stored ? JSON.parse(stored) : {};
    } catch {
        return {};
    }
};

const saveInteractionsToStorage = (interactions: Record<string, UserInteraction>) => {
    try {
        localStorage.setItem('userInteractions', JSON.stringify(interactions));
    } catch (error) {
        console.error('Failed to save interactions to localStorage:', error);
    }
};

const initialState: UserInteractionsState = {
    interactions: loadInteractionsFromStorage(),
};

export const userInteractionsSlice = createSlice({
    name: 'userInteractions',
    initialState,
    reducers: {
        rateArticle: (state, action: PayloadAction<{ articleId: string; rating: number }>) => {
            const { articleId, rating } = action.payload;

            if (!state.interactions[articleId]) {
                state.interactions[articleId] = {
                    articleId,
                    hasRated: false,
                    isFavorite: false,
                };
            }

            state.interactions[articleId].hasRated = true;
            state.interactions[articleId].userRating = rating;
            state.interactions[articleId].ratedAt = new Date().toISOString();

            saveInteractionsToStorage(state.interactions);
        },

        toggleFavorite: (state, action: PayloadAction<string>) => {
            const articleId = action.payload;

            if (!state.interactions[articleId]) {
                state.interactions[articleId] = {
                    articleId,
                    hasRated: false,
                    isFavorite: false,
                };
            }

            const wasAlreadyFavorite = state.interactions[articleId].isFavorite;
            state.interactions[articleId].isFavorite = !wasAlreadyFavorite;

            if (!wasAlreadyFavorite) {
                state.interactions[articleId].favoritedAt = new Date().toISOString();
            } else {
                delete state.interactions[articleId].favoritedAt;
            }

            saveInteractionsToStorage(state.interactions);
        },

        loadInteractions: (state) => {
            state.interactions = loadInteractionsFromStorage();
        },

        clearInteractions: (state) => {
            state.interactions = {};
            localStorage.removeItem('userInteractions');
        },
    },
});

export const {
    rateArticle,
    toggleFavorite,
    loadInteractions,
    clearInteractions,
} = userInteractionsSlice.actions;