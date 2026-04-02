import { Button, styled } from '@mui/material';

export const Image = styled('img')(() => ({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
}));

export const StyledButton = styled(Button)((props) => {
  const {
    theme: {
      typography: { pxToRem },
    },
  } = props;

  return {
    width: 'fit-content',
    borderRadius: pxToRem(16),
  };
});
