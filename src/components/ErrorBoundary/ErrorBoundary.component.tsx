import { ErrorBoundary as ErrorBoundaryComponent } from 'react-error-boundary';
import { useNavigate } from 'react-router-dom';

import { COMMON_CONSTANTS, ROUTES } from '@constants';
import { Error } from '@scenes';

import { ErrorBoundaryProps } from './ErrorBoundary.types';

export const ErrorBoundary = (props: ErrorBoundaryProps) => {
  const { children } = props;

  /**Hook */
  const navigate = useNavigate();

  return (
    <ErrorBoundaryComponent
      onReset={() => navigate(ROUTES.SUGGESTIONS)}
      fallback={
        <Error errorCode={COMMON_CONSTANTS.ERROR_CODES.INTERNAL_SERVER_ERROR} />
      }
    >
      {children}
    </ErrorBoundaryComponent>
  );
};
