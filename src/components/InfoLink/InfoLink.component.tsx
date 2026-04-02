import { Link, Typography } from '@mui/material';

import { InfoLinkProps } from './InfoLink.types';

export const InfoLink = (props: InfoLinkProps) => {
  const { label, value, href } = props;

  return (
    <Typography textAlign='center'>
      {label}:{' '}
      {value ? (
        <Link href={href} target='_blank' rel='noreferrer'>
          <Typography variant='caption'>{value}</Typography>
        </Link>
      ) : (
        <Typography color='error' variant='caption'>
          No {label}
        </Typography>
      )}
    </Typography>
  );
};
