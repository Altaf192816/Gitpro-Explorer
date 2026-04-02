export const loginConfig = {
  /**
   * heading of the login card
   */
  heading: 'Login with Github PAT',
  /**
   * placeholder text for pat token login input
   */
  inputLabel: 'Personal Access Token',
  /**
   * error message when user put wrong input
   */
  errorInputMessages: {
    /**
     * text for error message when input field is empty
     */
    required: 'Personal Access Token is required',
    /**
     * text for error message when input does not match the regex pattern
     */
    patternNotMatch: 'Invalid PAT. Must start with "ghp_"',
    /**
     * text for network failure
     */
    networkIssue: 'Server error, please try again!',
  },
  /**
   * aria label text for button to toggle pat visibility
   */
  inputVisibilityAriaLabel: 'toggle password visibility',
  /**
   * regex pattern to validate input for pat
   */
  regexPattern: /^ghp_[a-zA-Z0-9]{36}$/,
  /**
   * text that render below login button
   */
  helperText: {
    text: ' Need help generating the PAT?',
    link: 'Learn more',
  },
  /**
   * link to github for pat generating information
   */
  patGenerateInformationHref:
    'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens',
  /**
   * snackbar text
   */
  snackbarText: {
    successFullLogin: 'Welcome!',
    loginFailed: 'Invalid credentials',
  },
} as const;
