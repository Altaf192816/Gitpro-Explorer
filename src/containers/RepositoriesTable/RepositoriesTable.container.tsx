import { useCallback, useEffect, useState } from 'react';
import {
  Box,
  CircularProgress,
  TablePagination,
  Typography,
} from '@mui/material';

import { DataTable } from '@components';
import { useAppSelector } from '@hooks';
import { RepositoriesInfo } from '@redux';
import { RootState, useGetRepositoriesApiQuery } from '@redux';

import { repositoriesTableHeading } from './RepositoriesTable.config';
import { RepositoriesProps } from './RepositoriesTable.types';

export const RepositoriesTable = (props: RepositoriesProps) => {
  const { loginName, totalRepositoriesCount } = props;
  const { patToken } = useAppSelector((state: RootState) => state.auth);

  /**state */
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [repositories, setRepositories] = useState<RepositoriesInfo[]>([]);
  const [hasMore, setHasMore] = useState(false);

  const { data, isLoading, isError, refetch } = useGetRepositoriesApiQuery({
    name: loginName,
    token: patToken,
    perPage: rowsPerPage,
    page: page + 1,
  });

  /**
   *
   * @param _ unused parameter
   * @param newPage next page to fetch
   */
  const handleChangePage = (
    _: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number,
  ) => {
    setPage(newPage);
    setHasMore(true);
  };

  /**
   *
   * @param event click event pass as parameter when click on next and previous button
   */
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
    setHasMore(true);
  };

  /**
   * function to get repositories data
   */
  const getRepositoriesData = useCallback(async () => {
    const { data: newRepositories } = await refetch();

    if (newRepositories) {
      setRepositories(newRepositories);
    }

    setHasMore(false);
  }, [refetch]);

  /**
   * effect to update repositories state
   */
  useEffect(() => {
    if (repositories.length === 0 && data) {
      setRepositories(data);
    }

    if (hasMore) {
      void getRepositoriesData();
    }
  }, [repositories.length, data, getRepositoriesData, hasMore]);

  if (isLoading) return <CircularProgress />;

  if (isError)
    return <Typography>Not Getting Repositories, please try again</Typography>;

  if (repositories?.length === 0 && repositories)
    return <Typography>No Repository Yet!</Typography>;

  const repos = repositories?.map((row) => [
    { data: row.name },
    { data: row.stargazersCount },
    { data: row.forksCount },
    { data: row.openIssuesCount },
    { data: row.private ? 'private' : 'public' },
    { data: row.language },
    { data: row.htmlUrl },
    { data: row.topics },
  ]);

  return (
    <Box>
      {hasMore ? (
        <CircularProgress />
      ) : (
        <>
          <DataTable
            tableColumnsData={repositoriesTableHeading}
            tableRowsData={repos || []}
          />
          <TablePagination
            component='div'
            count={totalRepositoriesCount}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </>
      )}
    </Box>
  );
};
