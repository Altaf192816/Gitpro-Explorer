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
import { RootState, useGetFollowingListQuery, UserInfo } from '@redux';

import { FollowingListProps } from './FollowingList.types';

export const FollowingList = (props: FollowingListProps) => {
  const { loginName, totalFollowingCount } = props;
  const { patToken } = useAppSelector((state: RootState) => state.auth);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [followings, setFollowings] = useState<
    Array<Omit<UserInfo, 'htmlUrl'>>
  >([]);

  const { data, isLoading, isError, refetch } = useGetFollowingListQuery({
    name: loginName,
    token: patToken,
    page,
  });
  const { shadows } = useTheme();
  const navigate = useNavigate();

  /**
   * function to increase page state by 1
   */
  const fetchMoreFollowingsData = () => {
    setPage((prevPage) => prevPage + 1);
    setHasMore(true);
  };

  /**
   * function to fetch more following list data
   */
  const getFollowingsData = useCallback(async () => {
    const { data: newFollowings } = await refetch();

    if (newFollowings) {
      setFollowings((followingsData) => [...followingsData, ...newFollowings]);
    }

    setHasMore(false);
  }, [refetch]);

  /**
   * effect to update followings state after fetching data
   */
  useEffect(() => {
    if (followings.length === 0 && data) setFollowings(data);
    if (hasMore) void getFollowingsData();
  }, [data, followings, hasMore, getFollowingsData]);

  if (isLoading) return <CircularProgress />;

  if (isError)
    return <Typography>Not Getting followings, please try again</Typography>;

  if (followings?.length === 0 && followings)
    return <Typography>No Following Yet!</Typography>;

  return (
    <InfiniteScroll
      dataLength={followings?.length || 0}
      next={fetchMoreFollowingsData}
      hasMore={followings.length < totalFollowingCount}
      initialScrollY={0}
      loader={
        <Box textAlign='center' padding={1}>
          <CircularProgress />
        </Box>
      }
      height={500}
      scrollableTarget='container'
    >
      <List
        sx={{
          width: '100%',
          bgcolor: 'background.paper',
          boxShadow: shadows[3],
          overflow: 'auto',
        }}
      >
        {followings?.map((following, index) => (
          <ListItem
            key={`${following.id}-${index}`}
            id={String(following.id)}
            imgAltText={`${following.login} profile`}
            imgUrl={following.avatarUrl}
            text={following.login}
            buttonText='Profile'
            onClick={() => navigate(`/user/${following.login}`)}
          />
        ))}
      </List>
    </InfiniteScroll>
  );
};
