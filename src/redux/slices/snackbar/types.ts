import { AlertColor, AlertProps } from '@mui/material';

export type SnackbarState = {
  /**
   * boolean to check snackbar is open or not
   */
  isSnackbarOpen: boolean;
  /**
   * message to show if user is not authorized
   */
  message: string;
  /**
   * type of snackbar
   */
  severity: AlertColor;
  /**
   * duration after which snackbar will disappear in seconds
   */
  time: number;
  /**
   * style variant for snackbar
   */
  variant?: AlertProps['variant'];
};
