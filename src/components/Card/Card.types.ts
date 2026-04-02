export type CardProps = {
  /**
   * boolean to render loader in card
   */
  isCardLoading?: boolean;
  /**
   * boolean to render loader in button
   */
  isLoading: boolean;
  /**
   * avatar image in card
   */
  imgSource: string;
  /**
   * title of the card
   */
  title: string;
  /**
   * link button text
   */
  linkButtonText: string;
  /**
   * link button href
   */
  linkButtonHref: string;
  /**
   * navigation button text
   */
  navigationButtonText: string;
  /**
   * text of the primary button
   */
  primaryButtonText: string;
  /**
   * handler function execute when click on primary button
   */
  onClick: () => void;
  /**
   * function that execute when click on delete button
   * @returns void
   */
  onDelete: () => void;
  /**
   * function that execute when click on navigation button
   * @returns void
   */
  onNavigate: () => void;
};
