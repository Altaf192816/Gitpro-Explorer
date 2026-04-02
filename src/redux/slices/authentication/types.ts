import { UserData } from '@redux';

export type AuthStates = {
  /**
   * user data object from github api
   */
  user: UserData;
  /**
   * boolean to check whether the user is authorized or not
   */
  isAuthorized: boolean;
  /**
   * user pat token
   */
  patToken: string;
};
