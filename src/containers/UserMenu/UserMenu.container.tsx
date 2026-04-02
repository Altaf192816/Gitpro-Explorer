import { useNavigate } from 'react-router-dom';
import { Logout } from '@mui/icons-material';
import {
  Box,
  Divider,
  ListItemIcon,
  MenuItem,
  Stack,
  Typography,
} from '@mui/material';

import { COMMON_CONSTANTS, ROUTES } from '@constants';
import { useAppDispatch } from '@hooks';
import { handleLogoutUser } from '@redux';
import { deleteCookie } from '@utils';

import { StyledAvatar, StyledMenu } from './UserMenu.styles';
import { UserMenuProps } from './UserMenu.types';

export const UserMenu = (props: UserMenuProps) => {
  const {
    anchorEl,
    isAvatarMenuOpen,
    onAvatarMenuClose,
    name,
    login,
    avatarUrl,
  } = props;

  /**hooks */
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  /**
   * function for logging out login user
   * navigate the use to login page
   * remove pat from session storage
   * reset the redux store
   */
  const handleLogout = () => {
    navigate(`/${ROUTES.LOGIN}`);
    deleteCookie(COMMON_CONSTANTS.COOKIE_STORAGE_PAT_KEY);
    dispatch(handleLogoutUser());
  };

  return (
    <StyledMenu
      anchorEl={anchorEl}
      id='user-menu'
      open={isAvatarMenuOpen}
      onClose={onAvatarMenuClose}
      onClick={onAvatarMenuClose}
      transformOrigin={{ horizontal: 'right', vertical: 'top' }}
      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
    >
      <Stack
        spacing={3}
        component={MenuItem}
        onClick={() => navigate(`user/${login}`)}
      >
        <StyledAvatar>
          <Box
            component='img'
            src={avatarUrl}
            alt={`${name || login} profile`}
          />
        </StyledAvatar>
        <Typography component='p' variant='subtitle1'>
          {name || login} Profile
        </Typography>
      </Stack>
      <Divider />
      <MenuItem onClick={handleLogout}>
        <ListItemIcon>
          <Logout fontSize='small' color='error' />
        </ListItemIcon>
        <Typography color='error' component='p' variant='subtitle1'>
          Logout
        </Typography>
      </MenuItem>
    </StyledMenu>
  );
};
