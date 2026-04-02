import { createBrowserRouter, Navigate } from 'react-router-dom';

import { ErrorBoundary, ProtectedRoute } from '@components';
import { COMMON_CONSTANTS, ROUTES } from '@constants';
import { AppLayout } from '@layouts';
import { Error, Login, Suggestions, User } from '@scenes';

export const router = createBrowserRouter([
  {
    element: (
      <ErrorBoundary>
        <ProtectedRoute>
          <AppLayout />
        </ProtectedRoute>
      </ErrorBoundary>
    ),
    children: [
      {
        index: true,
        element: <Navigate replace to={`/${ROUTES.SUGGESTIONS}`} />,
      },
      {
        path: ROUTES.SUGGESTIONS,
        element: <Suggestions />,
      },
      {
        path: ROUTES.USER,
        element: <User />,
      },
      {
        path: ROUTES.USERPROFILE,
        element: <User />,
      },
    ],
  },
  {
    element: (
      <ErrorBoundary>
        <AppLayout />
      </ErrorBoundary>
    ),
    children: [
      {
        index: true,
        element: <Navigate replace to={`/${ROUTES.LOGIN}`} />,
      },
      {
        path: ROUTES.LOGIN,
        element: <Login />,
      },
    ],
  },
  {
    path: ROUTES.PAGE_NOT_FOUND,
    element: <Error errorCode={COMMON_CONSTANTS.ERROR_CODES.PAGE_NOT_FOUND} />,
  },
]);
