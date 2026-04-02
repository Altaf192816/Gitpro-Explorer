import { useCallback, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { CircularProgress, Stack } from '@mui/material';

import { COMMON_CONSTANTS, ROUTES } from '@constants';
import { useAppSelector } from '@hooks';
import { handleUpdateUser, RootState, useLazyGetUserQuery } from '@redux';
import { deleteCookie, loadCookie } from '@utils';

import { ProtectedRouteProps } from './ProtectedRoute.types';

export const ProtectedRoute = (props: ProtectedRouteProps) => {
  const { children } = props;

  /**getting token from session storage */
  const { patToken } = loadCookie(COMMON_CONSTANTS.COOKIE_STORAGE_PAT_KEY, {
    patToken: '',
  });

  /**hooks */
  const isAuthorized = useAppSelector(
    (state: RootState) => state.auth.isAuthorized,
  );
  const [getUser] = useLazyGetUserQuery();
  const dispatch = useDispatch();

  /**
   * function for login user in case there is token in session storage and user is not authorized(isAuthorized is here to prevent api call if user is already authorized then we did not need to call api)
   */
  const login = useCallback(async () => {
    if (patToken && !isAuthorized) {
      const { data } = await getUser(patToken);
      if (data) {
        dispatch(
          handleUpdateUser({
            user: data,
            patToken: patToken,
            isAuthorized: true,
          }),
        );
      }
    }
  }, [dispatch, patToken, getUser, isAuthorized]);

  /**effect run when user refresh page and if data is fetched successfully then storing data in redux store */
  useEffect(() => {
    void login();
  }, [login]);

  /**if user is not authorized then we render a loader because we are rendering header components on the basis of authorization */
  if (!isAuthorized && patToken)
    return (
      <Stack height='100dvh' alignItems='center' justifyContent='center'>
        <CircularProgress />
      </Stack>
    );

  /**if there is no pat token or pat token is wrong and no authorized user then we navigate to login page and reset user data*/
  if (!patToken && !isAuthorized) {
    dispatch(
      handleUpdateUser({
        user: {
          avatar_url: '',
          id: 0,
          login: '',
          name: '',
        },
        patToken: '',
        isAuthorized: false,
      }),
    );

    deleteCookie(COMMON_CONSTANTS.COOKIE_STORAGE_PAT_KEY);

    return <Navigate to={`/${ROUTES.LOGIN}`} />;
  }

  return <>{children}</>;
};
