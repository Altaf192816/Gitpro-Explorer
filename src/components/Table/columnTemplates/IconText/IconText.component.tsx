import { GitHub } from '@mui/icons-material';
import { Link } from '@mui/material';

import { IconCell } from './IconText.styles';
import { BoldTextProps } from './IconText.types';

export const IconText = (props: BoldTextProps) => {
  const { href } = props;

  return (
    <IconCell>
      <Link display='inline-block' width='100%' height='100%' href={href}>
        <GitHub />
      </Link>
    </IconCell>
  );
};
