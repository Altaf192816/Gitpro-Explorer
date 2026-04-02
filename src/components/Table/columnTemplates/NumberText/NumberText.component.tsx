import { Typography, useTheme } from '@mui/material';

import { NumberCell } from './NumberText.styles';
import { MediumTextProps } from './NumberText.types';

export const MediumText = (props: MediumTextProps) => {
  const { value } = props;
  const {
    typography: { fontWeightMedium },
  } = useTheme();

  return (
    <NumberCell>
      <Typography fontWeight={fontWeightMedium}>
        {Intl.NumberFormat('en-US', {
          notation: 'compact',
          compactDisplay: 'short',
        }).format(value)}
      </Typography>
    </NumberCell>
  );
};
