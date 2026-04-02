import { HighlightOffRounded } from '@mui/icons-material';
import {
  Button,
  CardContent,
  CardHeader,
  CircularProgress,
  IconButton,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';

import { CtaButton } from '@components';

import { StyledAvatar, StyledCard } from './Card.styles';
import { CardProps } from './Card.types';
export const CardComponent = (props: CardProps) => {
  const {
    imgSource,
    onDelete,
    title,
    linkButtonText,
    linkButtonHref,
    onNavigate,
    navigationButtonText,
    isLoading,
    onClick,
    isCardLoading,
    primaryButtonText,
  } = props;

  /**hook */
  const {
    typography: { fontWeightBold, pxToRem },
  } = useTheme();

  return (
    <StyledCard>
      {isCardLoading ? (
        <Stack
          justifyContent='center'
          alignItems='center'
          minHeight={pxToRem(217)}
        >
          <CircularProgress />
        </Stack>
      ) : (
        <>
          <CardHeader
            avatar={
              <StyledAvatar src={imgSource} aria-label={title} alt={title} />
            }
            action={
              <Tooltip title='Card Delete'>
                <IconButton
                  onClick={onDelete}
                  aria-label='delete-button'
                  color='error'
                >
                  <HighlightOffRounded />
                </IconButton>
              </Tooltip>
            }
            title={
              <Typography fontWeight={fontWeightBold} variant='subtitle1'>
                {title}
              </Typography>
            }
          />
          <CardContent>
            <Stack
              flexDirection='row'
              justifyContent='space-between'
              marginBottom={3}
            >
              <Button
                href={linkButtonHref}
                target='_blank'
                rel='noreferrer'
                variant='contained'
                sx={{ borderRadius: pxToRem(16) }}
              >
                {linkButtonText}
              </Button>
              <CtaButton
                onClick={onNavigate}
                muiButtonProps={{ variant: 'outlined' }}
                text={navigationButtonText}
              />
            </Stack>
            <CtaButton
              muiButtonProps={{
                fullWidth: true,
                variant: 'contained',
                disabled: isLoading,
              }}
              isLoading={isLoading}
              text={primaryButtonText}
              onClick={onClick}
            />
          </CardContent>
        </>
      )}
    </StyledCard>
  );
};
