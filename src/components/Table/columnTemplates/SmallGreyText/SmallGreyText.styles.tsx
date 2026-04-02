import { styled, TableCell } from '@mui/material';

export const SmallGreyCell = styled(TableCell)((props) => {
  const {
    theme: {
      typography: { caption, pxToRem },
      palette: { grey },
    },
  } = props;

  return {
    border: 0,
    ...caption,
    color: grey[600],
    lineHeight: pxToRem(18),
    whiteSpace: 'nowrap',
  };
});
