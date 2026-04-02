import { Box, Typography } from '@mui/material';

import { Info } from './InfoBadge.styles';
import { InfoBadgeProps } from './InfoBadge.types';

export const InfoBadge = (props: InfoBadgeProps) => {
  const { label, Icon, count } = props;

  return (
    <Box textAlign='center'>
      <Typography>{label}</Typography>
      <Info variant='caption'>
        <Icon fontSize='small' />
        {Intl.NumberFormat('en-US', {
          notation: 'compact',
          compactDisplay: 'short',
        }).format(count)}
      </Info>
    </Box>
  );
};
