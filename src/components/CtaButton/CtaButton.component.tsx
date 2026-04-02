import { CircularProgress } from '@mui/material';

import { StyledButton } from './CtaButton.styles';
import { CtaButtonProps } from './CtaButton.types';

export const CtaButton = (props: CtaButtonProps) => {
  const { isLoading, muiButtonProps, text, onClick, minWidth } = props;

  return (
    <StyledButton {...muiButtonProps} onClick={onClick} minWidth={minWidth}>
      {isLoading ? <CircularProgress size={20} /> : text}
    </StyledButton>
  );
};
