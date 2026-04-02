export const COMMON_CONSTANTS = {
  /**
   * for maintaining spacing consistency
   */
  SPACING_FACTOR: 4,
  /**
   * for conversion to rem
   */
  APP_FONT_SIZE: 10,
  /**
   * types of error code
   */
  ERROR_CODES: {
    PAGE_NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500,
  },
  /**
   *key-value pair's key in session storage for storing pat token
   */
  COOKIE_STORAGE_PAT_KEY: 'userData',
  /**
   * height of the header with and without searchbar
   */
  HEADER_HEIGHT: {
    WITH_SEARCHBAR_MOBILE: 100,
    WITH_SEARCHBAR_DESKTOP: 56,
    WITHOUT_SEARCHBAR: 52.5,
  },
  /**
   * number of user to fetch for suggestion
   */
  RANDOM_USERS_FETCH_COUNT: 12,
  /**
   * number of user search result
   */
  SEARCH_RESULTS: 6,
  /**
   * number of followers and followings to display at initial render
   */
  FOLLOW_PER_PAGE_COUNT: 10,
} as const;
