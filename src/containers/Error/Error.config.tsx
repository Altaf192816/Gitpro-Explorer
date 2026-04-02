import { InternalServerError, PageNotFound } from '@assets/images';

export const errorConfig = {
  pageNotFound: {
    title: 'Page not Not Found',
    description:
      'Oops! Looks like you followed a bad link. If you think this is a problem with us, please tell us.',
    buttonText: 'Go back Home',
    src: PageNotFound,
    imageAlt: 'three person finding something on each number of 404',
    width: 768,
  },
  internalServerError: {
    title: 'Something went wrong',
    description:
      'Oops! Something went wrong on our end. Please try refreshing the page, or come back later.',
    buttonText: 'Go back Home',
    src: InternalServerError,
    imageAlt: 'a technician looking at the dead server machine',
    width: 600,
  },
} as const;
