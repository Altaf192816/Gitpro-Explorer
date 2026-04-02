import { Box, Chip, Stack, Tooltip } from '@mui/material';

import { NO_LABEL_TEXT } from './MultipleChips.constants';
import { MultipleChipsCell } from './MultipleChips.styles';
import { MultipleChipsProps } from './MultipleChips.types';

export const MultipleChips = (props: MultipleChipsProps) => {
  const { elements } = props;

  return (
    <MultipleChipsCell>
      <Stack
        gap={1}
        justifyContent={elements.length === 0 ? 'center' : 'start'}
      >
        {Array.from({ length: 2 }, (_, i) => i).map(
          (index) =>
            elements[index] && (
              <Chip
                variant='outlined'
                key={elements[index]}
                color='primary'
                label={elements[index]}
              />
            ),
        )}
        {elements.length > 2 && (
          <Tooltip placement='top' title={elements.slice(2).join(' , ')} arrow>
            <Box>
              <Chip
                variant='outlined'
                color='primary'
                label={`${elements.length - 2} more`}
              />
            </Box>
          </Tooltip>
        )}
        {elements.length === 0 && (
          <Chip variant='outlined' color='default' label={NO_LABEL_TEXT} />
        )}
      </Stack>
    </MultipleChipsCell>
  );
};
