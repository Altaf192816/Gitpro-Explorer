import { Chip } from '@mui/material';

import { ChipCell } from './ChipText.styles';
import { ChipTextProps } from './ChipText.types';

export const ChipText = (props: ChipTextProps) => {
  const { label, color } = props;

  return (
    <ChipCell>
      <Chip label={label} color={color} />
    </ChipCell>
  );
};
