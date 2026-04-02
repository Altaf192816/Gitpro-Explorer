export type UserMenuProps = {
  /**
   * It's used to set the position of the menu.
   */
  anchorEl: null | HTMLElement;
  /**
   * boolean to check whether menu is open or not
   */
  isAvatarMenuOpen: boolean;
  /**
   *
   * @param event object that contain data about mouse event on a particular element
   * @returns void
   */
  onAvatarMenuClose: (event: React.MouseEvent<HTMLElement>) => void;
  /**
   * name of the login user
   */
  name: string;
  /**
   * login name of the user
   */
  login: string;
  /**
   * source of the user avatar image
   */
  avatarUrl: string;
};
