import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Brightness4, Brightness7, Groups } from '@mui/icons-material';
import {
  Box,
  Button,
  debounce,
  Stack,
  Theme,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';

import { Logo } from '@assets/icons';
import { ListItem, SearchBar } from '@components';
import { COMMON_CONSTANTS, ROUTES } from '@constants';
import { UserMenu } from '@containers';
import { useAppSelector } from '@hooks';
import {
  handleOpenSnackbar,
  handleToggleTheme,
  RootState,
  useLazyGetUsersQuery,
  UserData,
} from '@redux';
import { loadCookie } from '@utils';

import { CREATE_PAT_HREF, SEARCHING_ERROR_MESSAGE } from './Header.constant';
import {
  HeaderContainer,
  StyledAppBar,
  StyledAvatar,
  StyledIconButton,
  StyledLink,
} from './Header.styles';

export const Header = () => {
  /**Hooks */
  const [getUsers, { data: users, isLoading, isFetching, isError, isSuccess }] =
    useLazyGetUsersQuery();
  const {
    palette: {
      common: { black },
    },
    typography: { pxToRem },
    spacing,
  } = useTheme();
  const {
    user: { avatar_url: avatarUrl, name, login },
    isAuthorized,
  } = useAppSelector((state: RootState) => state.auth) as {
    user: UserData;
    isAuthorized: boolean;
  };
  const mode = useAppSelector((state: RootState) => state.theme.mode);
  const navigate = useNavigate();
  const isDesktopView = useMediaQuery((theme: Theme) =>
    theme.breakpoints.up('lg'),
  );
  const { patToken } = loadCookie(COMMON_CONSTANTS.COOKIE_STORAGE_PAT_KEY, {
    patToken: '',
  });
  const dispatch = useDispatch();

  /**states */
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const isAvatarMenuOpen = Boolean(anchorEl);
  const [options, setOptions] = useState<UserData[] | null>(null);
  const [inputValue, setInputValue] = useState('');

  /**
   * function to close avatar menu
   */
  const handleAvatarMenuClose = () => {
    setAnchorEl(null);
  };

  /**
   * function to open avatar menu
   * @param event click event
   */
  const handleAvatarMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  /**
   * function to handle click and enter event on list item
   * @param user user data from api
   */
  const handleClickListItem = (user: UserData) => {
    navigate(`user/${user?.login}`);
  };

  /**
   * function to render list item
   * @param props contain props passes from renderOption of Autocomplete
   * @param option user data from api
   * @returns List item
   */
  const handleRenderList = (
    props: React.HTMLAttributes<HTMLLIElement>,
    option: UserData,
  ) => {
    const { avatar_url: imageUrl, login: loginName, id } = option;

    return (
      <ListItem
        id={String(option.id)}
        imgAltText={`${name || login} profile`}
        imgUrl={imageUrl}
        key={id}
        optionProps={props}
        text={loginName}
      />
    );
  };

  /**
   * function to implement debouncing using mui debounce
   * @param input string passes to function that fetches data from api
   */
  const debouncedTrigger = useMemo(
    () =>
      debounce((input: string) => {
        if (input) {
          void getUsers({ name: input, token: patToken });
        } else {
          setOptions([]);
        }
      }, 400),
    [getUsers, patToken],
  );

  /**
   * handler function that execute when search input changes
   * @param _ unused parameter
   * @param newInputValue input string from search
   */
  const handleInputChange = (_: unknown, newInputValue: string) => {
    setInputValue(newInputValue);
    debouncedTrigger(newInputValue);
  };

  /**
   * effect to sync api data to state
   */
  useEffect(() => {
    if (users) {
      setOptions(users);
    }
    if (!inputValue) {
      setOptions([]);
    }
    if (isError) {
      dispatch(
        handleOpenSnackbar({
          message: SEARCHING_ERROR_MESSAGE,
          variant: 'standard',
          severity: 'error',
        }),
      );
    }
  }, [users, inputValue, isError, dispatch]);

  /**config to render searchbar for searching other users using there github login name  */
  const searchConfig = {
    /**
     * options that render when user searches for user
     */
    options,
    /**
     * boolean to render loader inside searchbar
     */
    isLoading: isLoading || isFetching,
    /**
     * placeholder for searchbar
     */
    placeholder: 'Search by login name',
    /**
     * text will render if options array is empty
     */
    noOptionsText: 'no user exist',
    /**
     * handler function execute when user click one of the option
     */
    onClickListItem: handleClickListItem,
    /**
     * handler function that execute when user type in the searchbar
     */
    onInputChange: handleInputChange,
    /**
     * handler function to render option as list item
     */
    renderOption: handleRenderList,
    /**
     * boolean to check whether user data fetched successfully or not
     */
    isSuccess,
  };

  return (
    <HeaderContainer component='header'>
      <StyledAppBar position='static' component='div'>
        <StyledLink color={black} underline='none' href='/'>
          <Box maxWidth={28}>
            <Box
              sx={{
                filter: `${mode === 'dark' ? 'invert(70%)' : 'invert(0)'}`,
              }}
              component='img'
              src={Logo}
              alt='GitPro logo'
            />
          </Box>
          <Typography color='text.primary' component='p' variant='h2'>
            GitPro
          </Typography>
        </StyledLink>
        {isDesktopView && isAuthorized ? (
          <>
            <Box minWidth={pxToRem(400)}>
              <SearchBar<UserData> {...searchConfig} />
            </Box>
            <Box flexGrow={1} />
          </>
        ) : (
          <Box flexGrow={1} />
        )}
        <Tooltip title='Theme toggle'>
          <StyledIconButton
            size='large'
            aria-label='theme-toggle-button'
            onClick={() => dispatch(handleToggleTheme())}
          >
            {mode === 'dark' ? <Brightness4 /> : <Brightness7 />}
          </StyledIconButton>
        </Tooltip>
        {isAuthorized && (
          <>
            <Stack flexDirection='row' gap={2} alignItems='center'>
              <Tooltip title='user suggestion'>
                <StyledIconButton
                  size='large'
                  aria-label='user suggestion'
                  onClick={() => navigate(`/${ROUTES.SUGGESTIONS}`)}
                >
                  <Groups />
                </StyledIconButton>
              </Tooltip>
              <Stack flexDirection='row' alignItems='center' textAlign='center'>
                <Tooltip
                  title='user detail'
                  slotProps={{
                    popper: {
                      modifiers: [
                        {
                          name: 'offset',
                          options: {
                            offset: [-10, 0],
                          },
                        },
                      ],
                    },
                  }}
                >
                  <StyledIconButton
                    onClick={handleAvatarMenuOpen}
                    size='small'
                    aria-controls={isAvatarMenuOpen ? 'user-menu' : undefined}
                    aria-haspopup='true'
                    aria-expanded={isAvatarMenuOpen ? 'true' : undefined}
                  >
                    <StyledAvatar>
                      <Box
                        component='img'
                        src={avatarUrl}
                        alt={`${name || login} profile`}
                      />
                    </StyledAvatar>
                  </StyledIconButton>
                </Tooltip>
              </Stack>
            </Stack>
            <UserMenu
              anchorEl={anchorEl}
              avatarUrl={avatarUrl}
              isAvatarMenuOpen={isAvatarMenuOpen}
              login={login}
              name={name}
              onAvatarMenuClose={handleAvatarMenuClose}
            />
          </>
        )}
        {!isAuthorized && (
          <Button
            sx={{ borderRadius: pxToRem(16), boxShadow: 'none' }}
            variant='contained'
            href={CREATE_PAT_HREF}
            target='_blank'
            rel='noreferrer'
          >
            Create Pat
          </Button>
        )}
      </StyledAppBar>
      {!isDesktopView && isAuthorized ? (
        <Box marginTop={spacing(2)}>
          <SearchBar<UserData> {...searchConfig} />
        </Box>
      ) : null}
    </HeaderContainer>
  );
};
