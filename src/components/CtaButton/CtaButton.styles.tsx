import { Button, styled } from '@mui/material';

import { StyledButtonProps } from './CtaButton.types';

export const StyledButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'minWidth',
})<StyledButtonProps>((props) => {
  const {
    theme: {
      typography: { pxToRem },
    },
    minWidth,
  } = props;

  return {
    borderRadius: pxToRem(16),
    minHeight: pxToRem(36.5),
    minWidth: minWidth ? pxToRem(minWidth) : 'min-content',

    '&:hover': {
      boxShadow: 'none',
    },
  };
});
