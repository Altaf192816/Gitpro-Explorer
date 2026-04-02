import { Avatar, Card, styled } from '@mui/material';

export const StyledCard = styled(Card)((props) => {
  const {
    theme: {
      typography: { pxToRem },
      shadows,
    },
  } = props;

  return {
    minHeight: pxToRem(217),
    boxShadow: shadows[1],

    '&:hover': { boxShadow: shadows[6] },
  };
});

export const StyledAvatar = styled(Avatar)((props) => {
  const {
    theme: {
      typography: { pxToRem },
      shadows,
    },
  } = props;

  return {
    minWidth: pxToRem(60),
    minHeight: pxToRem(60),
    boxShadow: shadows[2],
  };
});
