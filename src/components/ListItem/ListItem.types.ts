import { ListItemProps as MuiListItemProps } from '@mui/material';

export type ListItemProps = {
  /**
   * image source for avatar image
   */
  imgUrl: string;
  /**
   * alt text for avatar image
   */
  imgAltText: string;
  /**
   * primary text for list item
   */
  text: string;
  /**
   * option props to render list item as search result
   */
  optionProps?: MuiListItemProps;
  /**
   * unique id for the list item
   */
  id: string;
  /**
   * button text
   */
  buttonText?: string;
  /**
   * handler function that execute when click on the button
   */
  onClick?: () => void;
};
