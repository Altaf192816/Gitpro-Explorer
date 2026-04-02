import React, { useCallback, useEffect, useMemo, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useNavigate } from 'react-router-dom';
import { FindReplace } from '@mui/icons-material';
import {
  Box,
  CircularProgress,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';

import { CardComponent, Error as ErrorComponent } from '@components';
import { COMMON_CONSTANTS } from '@constants';
import { useAppDispatch, useAppSelector } from '@hooks';
import {
  API_CONSTANTS,
  handleOpenSnackbar,
  RootState,
  useFollowUserMutation,
  useGetFollowingListQuery,
  useGetRandomUsersQuery,
  userApi,
  UserInfo,
  useUnFollowUserMutation,
} from '@redux';

import { serverErrorConfig } from './Suggestion.config';
import { FOLLOW_ERROR_MESSAGES, SERVER_ERROR } from './Suggestion.constants';
import { SuggestionContainer } from './Suggestions.styles';

export const Suggestions = () => {
  /**to render half random user card */
  const halfRandomUserCount = COMMON_CONSTANTS.RANDOM_USERS_FETCH_COUNT / 2;

  /**user data from store */
  const {
    patToken,
    user: { login: loginUserName, id: loginUserId },
  } = useAppSelector((state: RootState) => state.auth);

  /**
   * function to generate random number other than range that include authenticated user
   * @returns random number
   */
  const randomNumberGenerator = () => {
    let id = Math.floor(Math.random() * API_CONSTANTS.RANDOM_USER_MAX_ID);
    if (
      id >= loginUserId - COMMON_CONSTANTS.RANDOM_USERS_FETCH_COUNT &&
      id <= loginUserId
    ) {
      id +=
        COMMON_CONSTANTS.RANDOM_USERS_FETCH_COUNT -
        (id - (loginUserId - COMMON_CONSTANTS.RANDOM_USERS_FETCH_COUNT)) +
        1;
    }

    return id;
  };

  /**
   * memoized value that need for initial render
   */
  const randomId = useMemo(randomNumberGenerator, [loginUserId]);

  /**hooks */
  const {
    data: userFollowingList,
    isLoading,
    isError: isFollowingListError,
  } = useGetFollowingListQuery({
    name: loginUserName,
    token: patToken,
    page: 1,
    perPage: 100,
  });
  const { data: initialRandomUsers, isError: isRandomUserError } =
    useGetRandomUsersQuery({
      id: randomId,
      randomUsers: COMMON_CONSTANTS.RANDOM_USERS_FETCH_COUNT,
      token: patToken,
    });
  const [follow] = useFollowUserMutation();
  const [unFollow] = useUnFollowUserMutation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  /**state */
  const [users, setUsers] = useState<
    Array<
      UserInfo & {
        isFollowed: boolean;
        isLoading: boolean;
        isCardLoading: boolean;
      }
    >
  >([]);
  const [refetching, setRefetching] = useState(false);
  const [hasMore, setHasMore] = useState(false);

  /**
   * function to fetch random user array data
   * @param fetchUsers number of random users data to fetch
   * @returns array of random users
   */
  const fetchRandomUsersData = async (
    fetchUsers: number = COMMON_CONSTANTS.RANDOM_USERS_FETCH_COUNT,
  ) => {
    const { data: randomUsers, isError } = await dispatch(
      userApi.endpoints.getRandomUsers.initiate(
        {
          id: randomNumberGenerator(),
          randomUsers: fetchUsers,
          token: patToken,
        },
        { subscribe: false, forceRefetch: true },
      ),
    );

    if (isError) {
      dispatch(
        handleOpenSnackbar({
          message: SERVER_ERROR,
          variant: 'standard',
          severity: 'error',
        }),
      );
    }

    return randomUsers;
  };

  /**
   * function to set status flag whether login user follow random users or not
   */
  const getRandomUsersDataWithFollowStatus = useCallback(
    (randomUsersData: UserInfo[]) => {
      const randomUserWithFollowStatus = randomUsersData.map((randomUser) => {
        const isFollowed = userFollowingList?.includes(randomUser);

        return {
          ...randomUser,
          isFollowed: Boolean(isFollowed),
          isLoading: false,
          isCardLoading: false,
        };
      });

      return randomUserWithFollowStatus;
    },
    [userFollowingList],
  );

  /**
   * function to add users data from api to local state
   */
  const addMoreUsers = async () => {
    const randomUsers = await fetchRandomUsersData(halfRandomUserCount);

    if (randomUsers) {
      const randomUserWithFollowStatus =
        getRandomUsersDataWithFollowStatus(randomUsers);
      setUsers((usersObj) => [...usersObj, ...randomUserWithFollowStatus]);
    }
  };

  /**
   * function to remove user data from users array
   * @param id unique id of the user to remove user from the users array
   */
  const handleDeleteUser = async (id: number, deleteCardPosition: number) => {
    /**removing user data from ui by filtering */
    setUsers((usersObject) =>
      usersObject.filter((userObject) => userObject.id !== id),
    );

    /**if reserve users data get one more than half we fetch users data half of the total count and fill our reserve users data  */
    if (users.length === halfRandomUserCount + 1) {
      setUsers((prevUsers) =>
        prevUsers.map((user, index) =>
          index >= deleteCardPosition ? { ...user, isCardLoading: true } : user,
        ),
      );

      await addMoreUsers();

      setUsers((prevUsers) =>
        prevUsers.map((user, index) =>
          index >= deleteCardPosition
            ? { ...user, isCardLoading: false }
            : user,
        ),
      );
    }
  };

  /**
   * handler function to refetch random user
   */
  const refetchUsers = async () => {
    setRefetching(true);
    const newRandomUsers = await fetchRandomUsersData();

    if (newRandomUsers) {
      const updatedUsers = getRandomUsersDataWithFollowStatus(newRandomUsers);
      setUsers(updatedUsers);
    }
    setRefetching(false);
  };

  /**
   * function to toggle follow and unFollow button
   * @param isFollowed boolean to check whether login user follow random user or not
   * @param name name a random user
   */
  const handleClickPrimaryButton = async (
    isFollowed: boolean,
    name: string,
  ) => {
    /** Optimistically update the UI by setting isLoading to true*/
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.login === name ? { ...user, isLoading: true } : user,
      ),
    );

    try {
      let result;
      if (isFollowed) {
        result = await unFollow({ name, token: patToken });
      } else {
        result = await follow({ name, token: patToken });
      }

      if (result.error)
        throw new Error(
          isFollowed
            ? FOLLOW_ERROR_MESSAGES.FOLLOW_ERROR
            : FOLLOW_ERROR_MESSAGES.UNFOLLOW_ERROR,
        );

      /** if the api call was successful update the follow status */
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user.login === name
            ? { ...user, isFollowed: !isFollowed, isLoading: false }
            : user,
        ),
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
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user.login === name ? { ...user, isLoading: false } : user,
        ),
      );
    }
  };

  const fetchMoreData = async () => {
    setHasMore(true);
    await addMoreUsers();
    setHasMore(false);
  };

  /** effect to fetch users data on mount */
  useEffect(() => {
    if (users.length === 0 && initialRandomUsers) {
      const randomUserWithFollowStatus =
        getRandomUsersDataWithFollowStatus(initialRandomUsers);
      setUsers(randomUserWithFollowStatus);
    }
  }, [users.length, initialRandomUsers, getRandomUsersDataWithFollowStatus]);

  if (isRandomUserError && isFollowingListError) {
    return (
      <ErrorComponent {...serverErrorConfig} onNavigate={() => navigate(0)} />
    );
  }

  return (
    <SuggestionContainer id='container'>
      <Box>
        <Stack flexDirection='row' justifyContent='space-between'>
          <Typography marginBottom={4} textTransform='capitalize' variant='h1'>
            People you may want to follow
          </Typography>
          <Tooltip title='Refresh'>
            <IconButton
              onClick={() => void refetchUsers()}
              sx={{ alignSelf: 'start' }}
              disabled={refetching}
              color='primary'
            >
              <FindReplace />
            </IconButton>
          </Tooltip>
        </Stack>
        {users.length === 0 || isLoading || refetching ? (
          <Stack flexDirection='row' justifyContent='center'>
            <CircularProgress />
          </Stack>
        ) : (
          <Box height='100dvh'>
            <InfiniteScroll
              dataLength={users.length}
              next={fetchMoreData}
              hasMore={true}
              loader={
                <Box textAlign='center' padding={1}>
                  {hasMore && <CircularProgress />}
                </Box>
              }
              scrollableTarget='container'
            >
              <Grid container spacing={4} columns={{ xs: 1, md: 2, lg: 3 }}>
                {users
                  .slice(
                    0,
                    users.length > COMMON_CONSTANTS.RANDOM_USERS_FETCH_COUNT
                      ? users.length - halfRandomUserCount
                      : halfRandomUserCount,
                  )
                  .map((user, index) => (
                    <React.Fragment key={`${user.id}-${index}`}>
                      <Grid item xs={1}>
                        {user && (
                          <CardComponent
                            isCardLoading={user.isCardLoading}
                            title={user.login}
                            isLoading={user.isLoading}
                            imgSource={user.avatarUrl}
                            linkButtonHref={user.htmlUrl}
                            linkButtonText='Github'
                            navigationButtonText='Profile'
                            onDelete={() =>
                              void handleDeleteUser(user.id, index)
                            }
                            onNavigate={() => navigate(`/user/${user.login}`)}
                            primaryButtonText={
                              user.isFollowed ? 'unFollow' : 'follow'
                            }
                            onClick={() => {
                              void handleClickPrimaryButton(
                                user.isFollowed,
                                user.login,
                              );
                            }}
                          />
                        )}
                      </Grid>
                    </React.Fragment>
                  ))}
              </Grid>
            </InfiniteScroll>
          </Box>
        )}
      </Box>
    </SuggestionContainer>
  );
};
