import { Box, Stack, Typography, useTheme } from '@mui/material';

import { CtaButton } from '@components';

import { ErrorProps } from './Error.types';

export const Error = (props: ErrorProps) => {
  const { title, description, buttonText, src, imageAlt, width, onNavigate } =
    props;

  /**Hook */
  const {
    typography: { pxToRem },
  } = useTheme();

  return (
    <Box textAlign='center'>
      <Box maxWidth={pxToRem(width)} margin='auto' marginBottom={8}>
        <Box component='img' src={src} alt={imageAlt} />
      </Box>
      <Stack alignItems='center'>
        <Typography variant='h1'>{title}</Typography>
        <Typography marginBottom={5} variant='subtitle1' component='p'>
          {description}
        </Typography>
        <CtaButton
          muiButtonProps={{ variant: 'contained' }}
          onClick={onNavigate}
          text={buttonText}
        />
      </Stack>
    </Box>
  );
};
