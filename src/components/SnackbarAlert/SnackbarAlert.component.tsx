import { Alert, Snackbar } from '@mui/material';

import { SnackbarAlertProps } from './SnackbarAlert.types';

export const SnackbarAlert = (props: SnackbarAlertProps) => {
  const {
    alertDuration,
    isSnackbarOpen,
    message,
    onCloseSnackbar,
    severity,
    variant,
  } = props;

  return (
    <Snackbar
      open={isSnackbarOpen}
      autoHideDuration={alertDuration}
      onClose={onCloseSnackbar}
    >
      <Alert onClose={onCloseSnackbar} severity={severity} variant={variant}>
        {message}
      </Alert>
    </Snackbar>
  );
};
