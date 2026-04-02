import { HTMLInputTypeAttribute, useEffect, useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import {
  Box,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';

import { Logo } from '@assets/icons';
import { CtaButton } from '@components';
import { COMMON_CONSTANTS, ROUTES } from '@constants';
import { useAppDispatch, useAppSelector } from '@hooks';
import {
  handleOpenSnackbar,
  handleUpdateUser,
  RootState,
  useLazyGetUserQuery,
} from '@redux';
import { loadCookie, saveCookie } from '@utils';

import { loginConfig } from './Login.config';
import { LoginContentContainer } from './Login.styles';

export const LoginContainer = () => {
  /**hooks */
  const [getUser, { isLoading }] = useLazyGetUserQuery();
  const {
    shadows,
    typography: { pxToRem },
    palette: {
      background: { paper },
    },
  } = useTheme();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      patToken: '',
    },
  });
  const { patToken: token } = loadCookie(
    COMMON_CONSTANTS.COOKIE_STORAGE_PAT_KEY,
    {
      patToken: '',
    },
  );
  const mode = useAppSelector((state: RootState) => state.theme.mode);

  /**state */
  const [inputType, setInputType] =
    useState<HTMLInputTypeAttribute>('password');

  /**
   * function to toggle visibility of text field
   */
  const handleToggleInputType = () =>
    setInputType((input) => (input === 'password' ? 'text' : 'password'));

  /**
   * @param event form event to remove page refreshing on submitting form
   */
  const onSubmit: SubmitHandler<{ patToken: string }> = async ({
    patToken,
  }) => {
    const { data, isError } = await getUser(patToken);

    if (isError) {
      dispatch(
        handleOpenSnackbar({
          message: loginConfig.errorInputMessages.networkIssue,
          severity: 'error',
          variant: 'standard',
        }),
      );

      return;
    }

    /**if there is no error and there is some text in the input field and user data is fetched successfully then navigate to the app*/
    if (!isError && patToken && data) {
      /**saving data in redux store to use in other pages */
      dispatch(
        handleUpdateUser({
          user: data,
          patToken,
          isAuthorized: true,
        }),
      );

      /**navigating to suggestion page(base route) */
      navigate(`/${ROUTES.SUGGESTIONS}`);

      /**saving pat Token in session storage */
      saveCookie(
        COMMON_CONSTANTS.COOKIE_STORAGE_PAT_KEY,
        {
          patToken,
        },
        1,
      );

      /**rendering welcome snackbar */
      dispatch(
        handleOpenSnackbar({
          message: `${loginConfig.snackbarText.successFullLogin} ${data.name || data.login}`,
          severity: 'success',
          variant: 'standard',
        }),
      );
    }

    /**if data is undefined(not fetched due to unauthorized user or some other reason) and there is some input data then error snackbar will show */
    if (!data && patToken) {
      dispatch(
        handleOpenSnackbar({
          message: loginConfig.snackbarText.loginFailed,
          severity: 'error',
          variant: 'standard',
        }),
      );
    }

    /**resetting the form input */
    reset();
  };

  /**getting token from session storage to prevent login user to visit login page without logout */
  useEffect(() => {
    if (token) {
      navigate(`/${ROUTES.SUGGESTIONS}`);
    }
  }, [navigate, token]);

  return (
    <LoginContentContainer>
      <Box
        padding={8}
        boxShadow={shadows[2]}
        maxHeight='min-content'
        borderRadius={pxToRem(16)}
        marginTop={pxToRem(60)}
        sx={{ backgroundColor: paper }}
      >
        <Box maxWidth={pxToRem(120)} margin='auto'>
          <Box
            sx={{
              filter: `${mode === 'dark' ? 'invert(70%)' : 'invert(0)'}`,
            }}
            component='img'
            src={Logo}
            alt='Git-pro logo'
          />
        </Box>
        <Typography marginBottom={8} variant='h1' textAlign='center'>
          {loginConfig.heading}
        </Typography>
        <Stack
          marginBottom={2}
          spacing={6}
          component='form'
          onSubmit={(e) => {
            e.preventDefault();
            void handleSubmit(onSubmit)();
          }}
        >
          <TextField
            data-testid='login-input'
            sx={{
              '& .MuiFormHelperText-root': {
                position: 'absolute',
                top: '100%',
              },
            }}
            disabled={isLoading}
            label={loginConfig.inputLabel}
            {...register('patToken', {
              required: loginConfig.errorInputMessages.required,
              pattern: {
                value: loginConfig.regexPattern,
                message: loginConfig.errorInputMessages.patternNotMatch,
              },
            })}
            aria-invalid={errors.patToken ? 'true' : 'false'}
            type={inputType}
            error={!!errors.patToken}
            helperText={
              errors.patToken?.type === 'required'
                ? loginConfig.errorInputMessages.required
                : errors.patToken?.message
            }
            InputProps={{
              endAdornment: (
                <InputAdornment position='end'>
                  <IconButton
                    data-testid='token-visibility-button'
                    aria-label={loginConfig.inputVisibilityAriaLabel}
                    onClick={handleToggleInputType}
                    onMouseDown={(e) => e.preventDefault()}
                  >
                    {inputType === 'text' ? (
                      <Visibility color='primary' />
                    ) : (
                      <VisibilityOff color='disabled' />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <CtaButton
            muiButtonProps={{
              type: 'submit',
              variant: 'contained',
              disabled: isLoading,
            }}
            isLoading={isLoading}
            text='login'
          />
        </Stack>
        <Box textAlign='center'>
          <Typography variant='caption'>
            {loginConfig.helperText.text}{' '}
            <Link
              target='_blank'
              rel='noreferrer'
              underline='hover'
              href={loginConfig.patGenerateInformationHref}
            >
              {loginConfig.helperText.link}
            </Link>
          </Typography>
        </Box>
      </Box>
    </LoginContentContainer>
  );
};
