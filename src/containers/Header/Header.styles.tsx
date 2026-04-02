import {
  AppBar,
  Avatar,
  Box,
  IconButton,
  Link,
  ListItem,
  styled,
} from '@mui/material';

export const HeaderContainer = styled(Box)((props) => {
  const {
    theme: {
      spacing,
      shadows,
      palette: {
        background: { default: backgroundColor },
      },
    },
  } = props;

  return {
    position: 'sticky',
    padding: spacing(2, 4),
    boxShadow: shadows[1],
    zIndex: 10,
    backgroundColor: backgroundColor,
  };
});

export const StyledAppBar = styled(AppBar)((props) => {
  const {
    theme: {
      palette: {
        background: { default: backgroundColor },
      },
      spacing,
    },
  } = props;

  return {
    backgroundColor: backgroundColor,
    backgroundImage: 'none',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(4),
    boxShadow: 'none',
    justifyContent: 'space-between',
  };
}) as typeof AppBar;

export const StyledLink = styled(Link)((props) => {
  const {
    theme: { spacing },
  } = props;

  return {
    display: 'flex',
    gap: spacing(1),
  };
});

export const StyledIconButton = styled(IconButton)((props) => {
  const {
    theme: {
      typography: { pxToRem },
      spacing,
      shadows,
    },
  } = props;

  return {
    boxShadow: shadows[2],
    padding: spacing(2),
    maxWidth: pxToRem(36),
    maxHeight: pxToRem(36),
  };
});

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

export const StyledListItem = styled(ListItem)((props) => {
  const {
    theme: {
      spacing,
      typography: { pxToRem },
    },
  } = props;

  return {
    minWidth: pxToRem(300),
    padding: spacing(12, 16),
  };
});
