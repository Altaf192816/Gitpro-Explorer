import { Chip, styled, TableCell } from '@mui/material';

export const ChipCell = styled(TableCell)((props) => {
  const {
    theme: {
      typography: { body1, pxToRem },
    },
  } = props;

  return {
    border: 0,
    ...body1,
    lineHeight: pxToRem(18),
    width: pxToRem(254),
    whiteSpace: 'nowrap',
    textAlign: 'center',
  };
});

export const StyledChip = styled(Chip)((props) => {
  const {
    theme: {
      typography: { caption, fontWeightLight, pxToRem },
      spacing,
    },
  } = props;

  return {
    ...caption,
    fontWeight: fontWeightLight,
    lineHeight: pxToRem(18),
    padding: spacing(1, 2),
    maxHeight: pxToRem(22),
    borderRadius: pxToRem(16),

    '& span': {
      padding: 0,
    },
  };
});
