import { createSlice } from '@reduxjs/toolkit';

import { BackDropState } from './types';

const initialState: BackDropState = {
  isBackDropOpen: false,
};

const backdropSlice = createSlice({
  name: 'backdropSlice',
  initialState,
  reducers: {
    /**
     * handler function to close backdrop
     * @param state current states object
     */
    handleCloseBackdrop(state: BackDropState) {
      state.isBackDropOpen = false;
    },
    /**
     * handler function to open backdrop
     * @param state current states object
     */
    handleOpenBackdrop(state: BackDropState) {
      state.isBackDropOpen = true;
    },
  },
});

export const { handleCloseBackdrop, handleOpenBackdrop } =
  backdropSlice.actions;
export const backdropReducer = backdropSlice.reducer;
