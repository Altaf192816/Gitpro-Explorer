import React from 'react';

export type SearchBarProps<T> = {
  /**
   * array of data
   */
  options: T[] | null;
  /**
   * loading state to show loader when data is render
   */
  isLoading: boolean;
  /**
   * boolean to check whether data fetched successfully or not
   */
  isSuccess: boolean;
  /**
   * function trigger when input changes with debouncing
   * @param input search input string
   * @returns void
   */
  onInputChange: (event: React.SyntheticEvent, value: string) => void;
  /**
   * function trigger when click on list item
   * @param data array of Data
   * @returns void
   */
  onClickListItem: (data: T) => void;
  /**
   * input placeholder text
   */
  placeholder: string;
  /**
   * text render when there is not array of data is empty
   */
  noOptionsText: string;
  /**
   * function to render list item
   * @param props contain props passes from renderOption of Autocomplete
   * @param option data item of array of data
   * @returns List Item
   */
  renderOption: (
    props: React.HTMLAttributes<HTMLLIElement> & {
      key: unknown;
    },
    option: T,
  ) => React.ReactElement;
};
