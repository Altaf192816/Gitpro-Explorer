import { Tooltip, Typography, useTheme } from '@mui/material';

import { BoldCell } from './BoldText.styles';
import { BoldTextProps } from './BoldText.types';

export const BoldText = (props: BoldTextProps) => {
  const { text } = props;
  const {
    typography: { fontWeightBold },
  } = useTheme();

  return (
    <BoldCell>
      <Tooltip placement='top' title={text} arrow>
        <Typography variant='body1' fontWeight={fontWeightBold}>
          {text}
        </Typography>
      </Tooltip>
    </BoldCell>
  );
};
