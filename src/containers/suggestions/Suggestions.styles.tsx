import { Box, styled } from '@mui/material';

export const SuggestionContainer = styled(Box)(({ theme }) => {
  const { spacing } = theme;

  return {
    padding: spacing(8, 4),
    height: '100%',
    overflow: 'auto',
    scrollbarGutter: 'stable',
  };
});
