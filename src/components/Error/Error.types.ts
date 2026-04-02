export type ErrorProps = {
  /**
   * title of the error message
   */
  title: string;
  /**
   *  description of the error message
   */
  description: string;
  /**
   * navigation button text
   */
  buttonText: string;
  /**
   * source of the error image
   */
  src: string;
  /**
   * alt text of the error image
   */
  imageAlt: string;
  /**
   * maximum width of the image
   */
  width: number;
  /**
   * handler function to navigate to a particular route
   * @returns void
   */
  onNavigate: () => void;
};
