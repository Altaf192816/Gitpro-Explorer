import { useCallback, useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  CircularProgress,
  List,
  Typography,
  useTheme,
} from '@mui/material';

import { ListItem } from '@components';
import { useAppSelector } from '@hooks';
import { RootState, useGetFollowersListQuery, UserInfo } from '@redux';

import { FollowerListProps } from './FollowersList.types';

export const FollowersList = (props: FollowerListProps) => {
  const { loginName, totalFollowerCount } = props;
  const { patToken } = useAppSelector((state: RootState) => state.auth);

  const { shadows } = useTheme();
  const navigate = useNavigate();

  /**states */
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [followers, setFollowers] = useState<Array<Omit<UserInfo, 'htmlUrl'>>>(
    [],
  );

  const { data, isLoading, isError, refetch } = useGetFollowersListQuery({
    name: loginName,
    token: patToken,
    page: page,
  });

  /**
   * function to increase page state by 1
   */
  const fetchMoreFollowerData = () => {
    setPage((prevPage) => prevPage + 1);
    setHasMore(true);
  };

  /**
   * function to fetch more followers list data
   */
  const getFollowersData = useCallback(async () => {
    const { data: newFollowers } = await refetch();

    if (newFollowers) {
      setFollowers((followersData) => [...followersData, ...newFollowers]);
    }

    setHasMore(false);
  }, [refetch]);

  /**
   * effect to update followers state after fetching data
   */
  useEffect(() => {
    if (followers.length === 0 && data) {
      setFollowers(data);
    }

    if (hasMore) {
      void getFollowersData();
    }
  }, [data, followers, hasMore, getFollowersData]);

  if (isLoading) return <CircularProgress />;

  if (isError)
    return <Typography>Not Getting followers, please try again</Typography>;

  if (followers?.length === 0 && followers)
    return <Typography>No Follower Yet!</Typography>;

  return (
    <InfiniteScroll
      dataLength={followers?.length || 0}
      next={fetchMoreFollowerData}
      hasMore={followers.length < totalFollowerCount}
      initialScrollY={0}
      loader={
        <Box textAlign='center' padding={1}>
          <CircularProgress />
        </Box>
      }
      height={500}
    >
      <List
        sx={{
          width: '100%',
          bgcolor: 'background.paper',
          boxShadow: shadows[3],
          overflow: 'auto',
        }}
      >
        {followers?.map((follower, index) => (
          <ListItem
            key={`${follower.id}-${index}`}
            id={String(follower.id)}
            imgAltText={`${follower.login} profile`}
            imgUrl={follower.avatarUrl}
            text={follower.login}
            buttonText='Profile'
            onClick={() => navigate(`/user/${follower.login}`)}
          />
        ))}
      </List>
    </InfiniteScroll>
  );
};
