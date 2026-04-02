export type DataTableProps = {
  /**
   * Data for each row.Can be a string, an object with `text` and `status`, or an object with `description` and `name`
   */
  tableRowsData: Array<Array<{ data: string | number | Array<string> }>>;
  /**
   * Configuration for each column
   * header is Column title
   * width is Column width
   * type is Determines how data is rendered
   */
  tableColumnsData: Array<{
    /**
     * header is Column title
     */
    header: string;
    /**
     * width is Column width
     */
    width: number;
    /**
     * type is Determines how data is rendered
     */
    columnType: string;
  }>;
};
