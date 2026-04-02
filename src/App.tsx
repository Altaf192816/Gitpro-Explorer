import { useMemo } from 'react';
import { RouterProvider } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';

import { useAppSelector } from '@hooks';
import { RootState } from '@redux';
import { router } from '@routes';
import { getTheme } from '@theme';

export const App = () => {
  const mode = useAppSelector((state: RootState) => state.theme.mode);

  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  );
};
