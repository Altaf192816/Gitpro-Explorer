import { combineReducers, configureStore } from '@reduxjs/toolkit';

import {
  authReducer,
  backdropReducer,
  snackbarReducer,
  themeReducer,
  userApi,
} from '@redux';

const rootReducer = combineReducers({
  [userApi.reducerPath]: userApi.reducer,
  auth: authReducer,
  snackbar: snackbarReducer,
  backdrop: backdropReducer,
  theme: themeReducer,
});

const createStore = () =>
  configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(userApi.middleware),
  });

export const store = createStore();
