import { InternalServerError } from '@assets/images';

/**
 * Error config to render error component for api error
 */
export const serverErrorConfig = {
  description: 'Error while getting data, please try again later',
  buttonText: 'Try Again',
  imageAlt: 'a technician looking at the dead server machine',
  src: InternalServerError,
  title: 'Server Error',
  width: 600,
};
