import { styled, Typography } from '@mui/material';

export const Info = styled(Typography)((props) => {
  const {
    theme: {
      shadows,
      spacing,
      typography: { pxToRem },
      palette: {
        text: { secondary },
      },
    },
  } = props;

  return {
    display: 'flex',
    alignItems: 'center',
    color: secondary,
    justifyContent: 'center',
    borderRadius: pxToRem(16),
    boxShadow: shadows[2],
    gap: spacing(1),
    variants: 'caption',
  };
});
