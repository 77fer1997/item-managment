import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
}

export interface UserState {
    currentUser: User | null;
    isAuthenticated: boolean;
}

const initialState: UserState = {
    currentUser: {
        id: '1',
        name: 'Random User',
        email: 'randomuser@egmail.com.com',
    },
    isAuthenticated: true,
};

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<User>) => {
            state.currentUser = action.payload;
            state.isAuthenticated = true;
        },
        logout: (state) => {
            state.currentUser = null;
            state.isAuthenticated = false;
        },
        updateUser: (state, action: PayloadAction<Partial<User>>) => {
            if (state.currentUser) {
                state.currentUser = { ...state.currentUser, ...action.payload };
            }
        },
    },
});

export const { setUser, logout, updateUser } = userSlice.actions;