import { useNavigate } from 'react-router-dom';
import { Box, useTheme } from '@mui/material';

import { Error } from '@components';
import { COMMON_CONSTANTS, ROUTES } from '@constants';
import { ErrorProps } from '@scenes';

import { errorConfig } from './Error.config';

export const ErrorContainer = (props: ErrorProps) => {
  const { errorCode } = props;

  /**hooks */
  const { spacing } = useTheme();
  const navigate = useNavigate();

  /**config */
  const { buttonText, description, imageAlt, src, title, width } =
    errorConfig[
      errorCode === COMMON_CONSTANTS.ERROR_CODES.PAGE_NOT_FOUND
        ? 'pageNotFound'
        : 'internalServerError'
    ];

  /**
   * handler function to navigate home route
   */
  const handleNavigateHome = () => {
    navigate(ROUTES.SUGGESTIONS);
  };

  return (
    <Box padding={spacing(16, 4, 4)}>
      <Error
        width={width}
        buttonText={buttonText}
        description={description}
        imageAlt={imageAlt}
        src={src}
        title={title}
        onNavigate={handleNavigateHome}
      />
    </Box>
  );
};
