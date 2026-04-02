import { AlertColor, AlertProps } from '@mui/material';

export type SnackbarAlertProps = {
  /**
   * boolean to check snackbar is open or not
   */
  isSnackbarOpen: boolean;
  /**
   * function to close snackbar
   * @returns void
   */
  onCloseSnackbar: () => void;
  /**
   * message to show if user is not authorized
   */
  message: string;
  /**
   * type of snackbar
   */
  severity: AlertColor;
  /**
   * style variant for snackbar
   */
  variant?: AlertProps['variant'];
  /**
   * duration after which snackbar will disappear
   */
  alertDuration: number;
};
