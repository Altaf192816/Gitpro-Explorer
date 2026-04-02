import { Box, styled } from '@mui/material';

import { COMMON_CONSTANTS } from '@constants';

export const LoginContentContainer = styled(Box)((props) => {
  const {
    theme: {
      spacing,
      typography: { pxToRem },
    },
  } = props;

  return {
    display: 'flex',
    justifyContent: 'center',
    padding: spacing(4),
    overflowY: 'auto',
    height: `calc(100dvh - ${pxToRem(COMMON_CONSTANTS.HEADER_HEIGHT.WITHOUT_SEARCHBAR)})`,
  };
});
