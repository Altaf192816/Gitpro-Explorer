/**
 * helper function to get the value of a specific cookie
 * @param key key of the cookie
 * @returns value of the cookie or null if it doesn't exist
 */
const getCookie = (key: string) => {
  const cookieString = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${key}=`));

  return cookieString ? decodeURIComponent(cookieString.split('=')[1]) : null;
};

/**
 * helper function to set a cookie
 * @param key key of the cookie
 * @param value value to store in the cookie
 * @param days expiration time in days
 */
const setCookie = (key: string, value: string, days?: number) => {
  let expires = '';
  if (days) {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    expires = `; expires=${date.toUTCString()}`;
  }
  document.cookie = `${key}=${encodeURIComponent(value)}${expires}; path=/`;
};

/**
 * function to get object data from cookies
 * @param key key of the data stored in the cookie
 * @param initialState initial state of the data
 * @returns if data with the specified key is present in the cookies, returns that data otherwise, returns the initial data
 */
export const loadCookie = <T>(key: string, initialState: T): T => {
  const cookieData = getCookie(key);
  if (!cookieData) return initialState;

  try {
    return JSON.parse(cookieData) as T;
    /**not using error object therefore removing no unused var rule in this line */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (_) {
    return initialState;
  }
};

/**
 * function to store data in cookies
 * @param key key of the data to store in the cookie
 * @param savedData data to store in the cookie
 * @param days expiration time in days
 */
export const saveCookie = <T>(key: string, savedData: T, days?: number) => {
  setCookie(key, JSON.stringify(savedData), days);
};

/**
 * function to delete cookie by changing expire time to 0
 * @param key cookie key in key value pair
 */
export const deleteCookie = (key: string) => {
  document.cookie = `${key}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
};
