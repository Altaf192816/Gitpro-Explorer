import { Box } from '@mui/material';

import { ErrorContainer } from '@containers';

import { ErrorProps } from './Error.types';

export const Error = (props: ErrorProps) => {
  const { errorCode } = props;

  return (
    <Box height='100dvh'>
      <ErrorContainer errorCode={errorCode} />
    </Box>
  );
};
