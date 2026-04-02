import { CSSObject } from '@mui/material';

import { COLOR } from '@constants';

export const base: Record<string, CSSObject> = {
  button: {
    padding: 0,
    background: 'none',
    border: 'none',
  },
  img: {
    width: '100%',
    height: '100%',
  },
  '::-webkit-scrollbar': {
    width: '0.5rem',
    height: '0.5rem',
  },
  '::-webkit-scrollbar-thumb': {
    background: COLOR.LIGHT.TEXT.SECONDARY,
    borderRadius: '1rem',
  },
};
