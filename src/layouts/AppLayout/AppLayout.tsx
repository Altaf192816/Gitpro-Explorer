import { Outlet } from 'react-router-dom';
import { Backdrop, Box, Theme, useMediaQuery, useTheme } from '@mui/material';

import { SnackbarAlert } from '@components';
import { COMMON_CONSTANTS } from '@constants';
import { Header } from '@containers';
import { useAppDispatch, useAppSelector } from '@hooks';
import { handleCloseSnackbar } from '@redux';

export const AppLayout = () => {
  /**hooks */
  const { isSnackbarOpen, message, severity, variant, time } = useAppSelector(
    (store) => store.snackbar,
  );
  const { isBackDropOpen } = useAppSelector((store) => store.backdrop);
  const dispatch = useAppDispatch();
  const isDesktop = useMediaQuery((theme: Theme) => theme.breakpoints.up('lg'));
  const {
    typography: { pxToRem },
  } = useTheme();

  return (
    <Box maxWidth={pxToRem(1440)} margin='auto'>
      <Header />
      <SnackbarAlert
        key={message}
        alertDuration={time * 1000}
        isSnackbarOpen={isSnackbarOpen}
        message={message}
        onCloseSnackbar={() => dispatch(handleCloseSnackbar())}
        severity={severity}
        variant={variant}
      />
      <Backdrop
        onClick={() => dispatch(handleCloseSnackbar())}
        sx={{ zIndex: 10, backgroundColor: 'transparent' }}
        open={isBackDropOpen}
      />
      <Box
        height={`calc(100dvh - ${pxToRem(COMMON_CONSTANTS.HEADER_HEIGHT[isDesktop ? 'WITH_SEARCHBAR_DESKTOP' : 'WITH_SEARCHBAR_MOBILE'])})`}
      >
        <Outlet />
      </Box>
    </Box>
  );
};
