import { createSlice } from '@reduxjs/toolkit';

import { ThemeStates } from './types';

const initialState: ThemeStates = {
  mode: 'dark',
};

const themeSlice = createSlice({
  name: 'themeSlice',
  initialState,
  reducers: {
    /**
     * Reducer to update the login user
     * @param state current states object
     */
    handleToggleTheme(state: ThemeStates) {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
    },
  },
});

export const { handleToggleTheme } = themeSlice.actions;
export const themeReducer = themeSlice.reducer;
