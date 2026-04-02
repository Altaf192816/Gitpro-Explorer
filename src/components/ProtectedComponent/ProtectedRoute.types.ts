import React from 'react';

export type ProtectedRouteProps = {
  /**
   * nested component render when user is authenticated
   */
  children: React.ReactNode;
};
