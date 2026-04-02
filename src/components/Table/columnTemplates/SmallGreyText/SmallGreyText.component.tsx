import { Typography, useTheme } from '@mui/material';

import { SmallGreyCell } from './SmallGreyText.styles';
import { SmallGreyTextProps } from './SmallGreyText.types';

export const SmallGreyText = (props: SmallGreyTextProps) => {
  const { text } = props;
  const {
    typography: { fontWeightMedium },
  } = useTheme();

  return (
    <SmallGreyCell>
      <Typography textAlign='center' fontWeight={fontWeightMedium}>
        {text}
      </Typography>
    </SmallGreyCell>
  );
};
