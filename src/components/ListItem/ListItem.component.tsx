import React from 'react';
import { Avatar, Divider, ListItemAvatar, ListItemText } from '@mui/material';

import { CtaButton } from '../CtaButton';

import { StyledListItem } from './ListItem.styles';
import { ListItemProps } from './ListItem.types';

export const ListItem = (props: ListItemProps) => {
  const { imgAltText, imgUrl, optionProps, text, id, buttonText, onClick } =
    props;

  return (
    <React.Fragment key={id}>
      <StyledListItem {...optionProps} key={id}>
        <ListItemAvatar>
          <Avatar src={imgUrl} alt={imgAltText} />
        </ListItemAvatar>
        <ListItemText primary={text} />
        {buttonText && (
          <CtaButton
            onClick={onClick}
            muiButtonProps={{ variant: 'contained' }}
            text={buttonText}
          />
        )}
      </StyledListItem>
      <Divider variant='inset' component='li' aria-hidden='true' />
    </React.Fragment>
  );
};
