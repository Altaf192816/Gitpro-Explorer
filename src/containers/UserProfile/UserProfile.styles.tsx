import { Avatar, Grid, Stack, styled } from '@mui/material';

export const UserProfileContainer = styled(Stack)((props) => {
  const {
    theme: { spacing },
  } = props;

  return {
    padding: spacing(8, 4),
    gap: spacing(4),
    overflowY: 'auto',
    height: '100%',
  };
});

export const ProfileContainer = styled(Grid)((props) => {
  const {
    theme: {
      spacing,
      shadows,
      typography: { pxToRem },
    },
  } = props;

  return {
    justifyContent: 'center',
    borderRadius: pxToRem(16),
    rowGap: spacing(8),
    boxShadow: shadows[2],
    padding: spacing(6, 4),
  };
});

export const ProfileContent = styled(Grid)((props) => {
  const {
    theme: { breakpoints, spacing },
  } = props;

  return {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing(4),

    [breakpoints.up('md')]: {
      flexDirection: 'row',
      justifyContent: 'start',
    },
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
    minWidth: pxToRem(120),
    minHeight: pxToRem(120),
    boxShadow: shadows[2],
  };
});

export const InfoBadgeContainer = styled(Grid)((props) => {
  const {
    theme: { spacing, breakpoints },
  } = props;

  return {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: spacing(4),
    justifyContent: 'center',

    [breakpoints.up('md')]: {
      paddingBlock: spacing(4),
      justifyContent: 'start',
    },
  };
});
