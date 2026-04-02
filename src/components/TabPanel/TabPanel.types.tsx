import React from 'react';

export type TabProps = {
  /**
   * Array of react element that render with its heading
   */
  components: Array<{
    /**
     * React functional component that going to render
     */
    component: React.ReactNode;
    /**
     * heading of the component that going render in tab options
     */
    tabHeading: string;
  }>;
  /**
   * function to change active tab
   * @param newTab new tab index that going to render
   * @returns void
   */
  onTabChange: (_: React.SyntheticEvent, newTab: number) => void;
  /**
   * active tag that change the render component in tabpanel
   */
  activeTab: number;
};
