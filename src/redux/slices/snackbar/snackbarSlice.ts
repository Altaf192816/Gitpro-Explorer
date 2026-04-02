import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AlertColor, AlertProps } from '@mui/material';

import { SnackbarState } from './types';

const initialState: SnackbarState = {
  isSnackbarOpen: false,
  message: '',
  severity: 'success',
  time: 5,
  variant: 'filled',
};

const snackbarSlice = createSlice({
  name: 'snackbarSlice',
  initialState,
  reducers: {
    /**
     * handler function to render sidebar
     * @param state current states
     * @param action action object that contain data for snackbar rendering
     */
    handleOpenSnackbar(
      state: SnackbarState,
      action: PayloadAction<{
        message: string;
        severity: AlertColor;
        variant: AlertProps['variant'];
      }>,
    ) {
      state.isSnackbarOpen = true;
      state.message = action.payload.message;
      state.severity = action.payload.severity;
      state.variant = action.payload.variant;
    },

    /**
     * handler function to remove sidebar and setting snackbar to initial state
     * @param state current states
     * @param action action object that contain data as payload passes from dispatch
     */
    handleCloseSnackbar(state: SnackbarState) {
      state.isSnackbarOpen = false;
      state.message = '';
      state.severity = 'success';
      state.time = 5;
      state.variant = 'filled';
    },
  },
});

export const { handleOpenSnackbar, handleCloseSnackbar } =
  snackbarSlice.actions;
export const snackbarReducer = snackbarSlice.reducer;
