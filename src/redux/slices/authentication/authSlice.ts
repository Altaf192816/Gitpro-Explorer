import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { UserData } from '@redux';

import { AuthStates } from './types';

const initialState: AuthStates = {
  user: {
    avatar_url: '',
    id: 0,
    login: '',
    name: '',
  },
  isAuthorized: false,
  patToken: '',
};

const authSlice = createSlice({
  name: 'authSlice',
  initialState,
  reducers: {
    /**
     * Reducer to update the login user
     * @param state current states object
     * @param action action object that contain data for login
     */
    handleUpdateUser(
      state: AuthStates,
      action: PayloadAction<{
        user: UserData;
        patToken: string;
        isAuthorized: boolean;
      }>,
    ) {
      state.user = action.payload.user;
      state.isAuthorized = action.payload.isAuthorized;
      state.patToken = action.payload.patToken;
    },
    /**
     * function to logout authorized user
     * @param state initial state
     */
    handleLogoutUser(state: AuthStates) {
      state.user = {
        avatar_url: '',
        id: 0,
        login: '',
        name: '',
      };
      state.isAuthorized = false;
      state.patToken = '';
    },
  },
});

export const { handleUpdateUser, handleLogoutUser } = authSlice.actions;
export const authReducer = authSlice.reducer;
