import { Avatar, Menu, menuClasses, styled } from '@mui/material';

export const StyledAvatar = styled(Avatar)((props) => {
  const {
    theme: {
      typography: { pxToRem },
    },
  } = props;

  return {
    maxWidth: pxToRem(28),
    maxHeight: pxToRem(28),
  };
});

export const StyledMenu = styled(Menu)((props) => {
  const {
    theme: {
      shadows,
      typography: { pxToRem },
    },
  } = props;

  return {
    top: pxToRem(5),

    [`& .${menuClasses.paper}`]: {
      boxShadow: shadows[2],
    },
  };
});
