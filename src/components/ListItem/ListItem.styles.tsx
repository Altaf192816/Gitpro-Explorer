import { ListItem, styled } from '@mui/material';

export const StyledListItem = styled(ListItem)((props) => {
  const {
    theme: { spacing },
  } = props;

  return {
    padding: spacing(2, 4),
  };
});
