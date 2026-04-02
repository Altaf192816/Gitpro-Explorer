import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Navigate, useParams } from 'react-router-dom';
import { FolderCopySharp, Person, Place } from '@mui/icons-material';
import {
  Box,
  CircularProgress,
  Grid,
  Stack,
  Theme,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';

import { CtaButton, InfoBadge, InfoLink, TabsPanel } from '@components';
import { ROUTES } from '@constants';
import {
  FOLLOW_ERROR_MESSAGES,
  FollowersList,
  FollowingList,
  RepositoriesTable,
} from '@containers';
import { useAppSelector } from '@hooks';
import {
  handleOpenSnackbar,
  RootState,
  useFollowUserMutation,
  useGetFollowingListQuery,
  useGetUserByNameQuery,
  useUnFollowUserMutation,
} from '@redux';

import { NO_BIO_TEXT } from './UserProfile.constants';
import {
  InfoBadgeContainer,
  ProfileContainer,
  ProfileContent,
  StyledAvatar,
  UserProfileContainer,
} from './UserProfile.styles';

export const UserProfile = () => {
  /**hooks */
  const {
    user: { login: authorizedUser },
    patToken,
  } = useAppSelector((state: RootState) => state.auth);
  let { username: userName } = useParams();

  if (!userName) {
    userName = authorizedUser;
  }

  const {
    data: user,
    isFetching,
    refetch: refetchUser,
    isError,
  } = useGetUserByNameQuery({
    name: userName || authorizedUser,
    token: patToken,
  });
  const [follow, { isLoading: isFollowing }] = useFollowUserMutation();
  const [unFollow, { isLoading: isUnFollowing }] = useUnFollowUserMutation();
  const { data: loginUserFollowingList } = useGetFollowingListQuery({
    name: authorizedUser,
    token: patToken,
    perPage: 100,
    page: 1,
  });
  const isTabletView = useMediaQuery((theme: Theme) =>
    theme.breakpoints.up('md'),
  );
  const {
    spacing,
    typography: { fontWeightBold },
  } = useTheme();
  const dispatch = useDispatch();

  /**state */
  const [value, setValue] = useState(0);
  const [isFollowUser, setIsFollowUser] = useState(false);

  /**effect to set state for follow and unFollow */
  useEffect(() => {
    if (userName && loginUserFollowingList) {
      const isFollowed = loginUserFollowingList.some(
        (follower) => follower.login === userName,
      );

      setIsFollowUser(isFollowed);
    }
  }, [userName, loginUserFollowingList]);

  /**
   * function to change active tab
   * @param _ have no ues
   * @param newTab new active tab
   */
  const handleChange = (_: React.SyntheticEvent, newTab: number) => {
    setValue(newTab);
  };

  /**configs for tab panel */
  const tabComponentConfig = [
    {
      component: (
        <FollowersList
          key={userName}
          totalFollowerCount={user?.followers || 0}
          loginName={userName || ''}
        />
      ),
      tabHeading: 'followers',
    },
    {
      component: (
        <FollowingList
          key={userName}
          totalFollowingCount={user?.following || 0}
          loginName={userName || ''}
        />
      ),
      tabHeading: 'followings',
    },
    {
      component: (
        <RepositoriesTable
          totalRepositoriesCount={user?.publicRepos || 0}
          key={userName}
          loginName={userName || ''}
        />
      ),
      tabHeading: 'Repositories',
    },
  ];

  /**config for rendering user github data count */
  const infoBadgeConfig = [
    {
      label: 'Followers',
      Icon: Person,
      count: user?.followers,
    },
    {
      label: 'Repositories',
      Icon: FolderCopySharp,
      count: user?.publicRepos,
    },
    {
      label: 'Followings',
      Icon: Person,
      count: user?.following,
    },
  ];

  /**config to render user links */
  const linkConfig = [
    { label: 'Blog', text: user?.blog, href: user?.blog },
    { label: 'Email', text: user?.email, href: `mailto:${user?.email}` },
  ].filter(Boolean);

  /**
   * function to toggle follow and unFollow button
   * @param isFollowed boolean to check whether login user follow random user or not
   * @param name name a random user
   */
  const handleFollow = async (name: string) => {
    /**optimistically update the UI by changing isFollowed to true if user login name is matched with name of the current user and vice versa */
    const isFollowed = loginUserFollowingList
      ?.map((followingUser) => followingUser.login)
      .includes(name);

    try {
      let result;

      if (isFollowed) {
        result = await unFollow({ name, token: patToken });
      } else {
        result = await follow({ name, token: patToken });
      }

      setIsFollowUser((isFollow) => !isFollow);

      if (result.error)
        throw new Error(
          isFollowed
            ? FOLLOW_ERROR_MESSAGES.FOLLOW_ERROR
            : FOLLOW_ERROR_MESSAGES.UNFOLLOW_ERROR,
        );
    } catch (error) {
      if (error instanceof Error) {
        dispatch(
          handleOpenSnackbar({
            message: error.message,
            variant: 'standard',
            severity: 'error',
          }),
        );
      }

      /** revert the loading state but leave the follow status unchanged */
      setIsFollowUser((isFollow) => !isFollow);
    }
    await refetchUser();
  };

  if (isError) {
    return <Navigate to={`/${ROUTES.PAGE_NOT_FOUND}`} />;
  }

  if (isFetching && !user)
    return (
      <Stack paddingBlock={8} alignItems='center'>
        <CircularProgress />
      </Stack>
    );

  return (
    <UserProfileContainer>
      <ProfileContainer
        container
        direction='row'
        columns={{ lg: 12, md: 2, xs: 1 }}
      >
        <ProfileContent item xs={1} md={1} lg={3}>
          <StyledAvatar src={user?.avatarUrl} alt={`${userName} profile`} />
          <Stack
            width={!isTabletView ? '100%' : 'min-content'}
            alignItems={`${isTabletView ? 'start' : 'center'}`}
          >
            <Typography variant='h2' fontWeight={fontWeightBold}>
              {userName}
            </Typography>
            {user?.location && (
              <Stack
                flexDirection='row'
                alignItems='center'
                marginBottom={spacing(3)}
              >
                <Place color='primary' />
                <Typography color='text.secondary' variant='caption'>
                  {user?.location}
                </Typography>
              </Stack>
            )}
            {authorizedUser !== userName && (
              <CtaButton
                minWidth={110}
                isLoading={isFollowing || isUnFollowing}
                text={isFollowUser ? 'UnFollow' : 'follow'}
                muiButtonProps={{
                  disabled: isFollowing || isUnFollowing,
                  fullWidth: isTabletView ? false : true,
                  variant: 'contained',
                }}
                onClick={() => void handleFollow(userName || '')}
              />
            )}
          </Stack>
        </ProfileContent>
        <Grid
          item
          xs={1}
          md={1}
          lg={5}
          paddingInline={4}
          paddingBlock={isTabletView ? 4 : 0}
        >
          {user?.bio ? (
            <Typography
              textAlign={`${isTabletView ? 'start' : 'center'}`}
              variant='body1'
            >
              {user?.bio}
            </Typography>
          ) : (
            <Typography textAlign='center' component='p' variant='h2'>
              {NO_BIO_TEXT}
            </Typography>
          )}
        </Grid>
        <InfoBadgeContainer item xs={1} md={1} lg={4}>
          <Stack
            flexDirection='row'
            justifyContent='center'
            gap={2}
            flexWrap='wrap'
          >
            {linkConfig.map(({ label, text, href }) => (
              <InfoLink
                key={label}
                label={label}
                value={text || ''}
                href={href || ''}
              />
            ))}
          </Stack>
          <Stack
            flexDirection='row'
            gap={4}
            justifyContent='center'
            flexWrap='wrap'
            minWidth='100%'
          >
            {infoBadgeConfig.map((infoBadge) => (
              <InfoBadge
                key={infoBadge.label}
                Icon={infoBadge.Icon}
                count={infoBadge.count || 0}
                label={infoBadge.label}
              />
            ))}
          </Stack>
        </InfoBadgeContainer>
      </ProfileContainer>
      <Box>
        <TabsPanel
          components={tabComponentConfig}
          activeTab={value}
          onTabChange={handleChange}
        />
      </Box>
    </UserProfileContainer>
  );
};
