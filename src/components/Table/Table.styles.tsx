import {
  Box,
  styled,
  TableCell,
  tableCellClasses,
  TableContainer,
  TableContainerProps,
  TableRow,
  Typography,
} from '@mui/material';

export const TransactionContent = styled(Box)((props) => {
  const {
    theme: { spacing },
  } = props;

  return {
    paddingBottom: spacing(4),
  };
});

export const TransactionHeading = styled(Typography)((props) => {
  const {
    theme: {
      typography: { fontWeightMedium, pxToRem },
    },
  } = props;

  return {
    fontWeight: fontWeightMedium,
    lineHeight: pxToRem(30),
  };
});

export const TransactionDescription = styled(Typography)((props) => {
  const {
    theme: {
      palette: {
        text: { secondary },
      },
      typography: { fontWeightLight, pxToRem },
    },
  } = props;

  return {
    lineHeight: pxToRem(20),
    fontWeight: fontWeightLight,
    color: secondary,
  };
});

export const StyledTableRow = styled(TableRow)((props) => {
  const {
    theme: {
      palette: {
        background: { default: backgroundColor, paper },
      },
    },
  } = props;

  return {
    '&:nth-of-type(odd)': {
      backgroundColor: backgroundColor,
    },

    '&:nth-of-type(even)': {
      backgroundColor: paper,
    },
  };
});

export const StyledTableHeaders = styled(TableCell)((props) => {
  const {
    theme: {
      palette: {
        text: { secondary },
        background: { default: backgroundColor },
      },
      typography: { caption, fontWeightMedium, pxToRem },
    },
  } = props;

  return {
    textAlign: 'center',

    [`&.${tableCellClasses.head}`]: {
      ...caption,
      backgroundColor,
      color: secondary,
      lineHeight: pxToRem(18),
      fontWeight: fontWeightMedium,
    },

    '&:nth-of-type(1)': {
      borderTopLeftRadius: pxToRem(16),
    },

    '&:last-child': {
      borderTopRightRadius: pxToRem(16),
    },
  };
});

export const StyledTableContainer = styled(TableContainer)<TableContainerProps>(
  (props) => {
    const {
      theme: {
        typography: { pxToRem },
      },
    } = props;

    return {
      boxShadow: 'none',
      maxHeight: pxToRem(475),
    };
  },
);
