import { ButtonProps } from '@mui/material';

export type CtaButtonProps = {
  /**
   * content that render inside button
   */
  text: string;
  /**
   * handler function that execute when click on the button
   * @returns void
   */
  onClick?: () => void;
  /**
   * mui button props
   */
  muiButtonProps: ButtonProps;
  /**
   * boolean to show loader inside button
   */
  isLoading?: boolean;
  /**
   * minimum width of the button
   */
  minWidth?: number;
};

export type StyledButtonProps = {
  /**
   * minimum width of the button
   */
  minWidth?: number;
};
