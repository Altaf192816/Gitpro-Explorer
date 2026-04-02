import { createTheme, PaletteMode } from '@mui/material';

import {
  BREAKPOINTS,
  COLOR,
  COMMON_CONSTANTS,
  FONT_FAMILY,
  FONT_WEIGHT,
  HTML_FONT_SIZE,
} from '@constants';

import { base } from './base';
import { reset } from './reset';
import { typography } from './typography';

export const getTheme = (mode: PaletteMode) =>
  createTheme({
    palette: {
      mode,
      primary: {
        main:
          mode === 'light' ? COLOR.LIGHT.PRIMARY.MAIN : COLOR.DARK.PRIMARY.MAIN,
      },
      text: {
        primary:
          mode === 'light' ? COLOR.LIGHT.TEXT.PRIMARY : COLOR.DARK.TEXT.PRIMARY,
        secondary:
          mode === 'light'
            ? COLOR.LIGHT.TEXT.SECONDARY
            : COLOR.DARK.TEXT.SECONDARY,
      },
      background: {
        default:
          mode === 'light'
            ? COLOR.LIGHT.BACKGROUND.DEFAULT
            : COLOR.DARK.BACKGROUND.DEFAULT,
        paper:
          mode === 'light'
            ? COLOR.LIGHT.BACKGROUND.PAPER
            : COLOR.DARK.BACKGROUND.PAPER,
      },
    },
    typography: {
      htmlFontSize: HTML_FONT_SIZE,
      fontFamily: `${FONT_FAMILY.PRIMARY}, ${FONT_FAMILY.FALLBACK}`,
      fontWeightRegular: FONT_WEIGHT.REGULAR,
      fontWeightMedium: FONT_WEIGHT.MEDIUM,
      fontWeightBold: FONT_WEIGHT.BOLD,
      ...typography,
    },
    breakpoints: {
      values: {
        xs: BREAKPOINTS.XS,
        sm: BREAKPOINTS.SM,
        md: BREAKPOINTS.MD,
        lg: BREAKPOINTS.LG,
        xl: BREAKPOINTS.XL,
      },
    },
    /**
     * function to convert values in px to rem with respect to spacing factor and html font-size
     * @param value number as multiple of 4
     * @returns a string in rem that is configured with spacing factor and html font-size
     */
    spacing: (value: number) =>
      `${(value * COMMON_CONSTANTS.SPACING_FACTOR) / COMMON_CONSTANTS.APP_FONT_SIZE}rem`,
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          ...reset,
          ...base,
        },
      },
    },
  });
