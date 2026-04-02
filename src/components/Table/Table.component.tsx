import { Paper, Table, TableBody, TableHead, TableRow } from '@mui/material';

import {
  BoldText,
  ChipText,
  IconText,
  MediumText,
  MultipleChips,
  SmallGreyText,
} from './columnTemplates';
import {
  StyledTableContainer,
  StyledTableHeaders,
  StyledTableRow,
} from './Table.styles';
import { DataTableProps } from './Table.types';

export const DataTable = (props: DataTableProps) => {
  const { tableColumnsData, tableRowsData } = props;

  /**
   * function to that check whether the data is array of string or not
   * @param data
   * @returns true if data is array of string and false if data is not array of string
   */
  const isStringArray = (
    dataArray: Array<string> | string | number,
  ): dataArray is string[] =>
    Array.isArray(dataArray) &&
    dataArray.every((data) => typeof data === 'string');

  return (
    <StyledTableContainer component={Paper}>
      <Table stickyHeader aria-label='table'>
        <TableHead>
          <TableRow>
            {tableColumnsData.map((column) => (
              <StyledTableHeaders width={column.width} key={column.header}>
                {column.header}
              </StyledTableHeaders>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {tableRowsData.map((rows, rowIndex) => (
            <StyledTableRow key={rowIndex}>
              {rows.map((row, columnIndex) => {
                const columnType = tableColumnsData[columnIndex].columnType;
                const rowData = row.data;
                switch (columnType) {
                  case 'boldText':
                    return (
                      <BoldText
                        key={columnIndex}
                        text={typeof rowData === 'string' ? rowData : ''}
                      />
                    );
                  case 'numberText':
                    return (
                      <MediumText
                        key={columnIndex}
                        value={typeof rowData === 'number' ? rowData : 0}
                      />
                    );
                  case 'chipText':
                    return (
                      <ChipText
                        key={columnIndex}
                        color={rowData === 'public' ? 'success' : 'error'}
                        label={typeof rowData === 'string' ? rowData : ''}
                      />
                    );
                  case 'mediumBoldText':
                    return (
                      <SmallGreyText
                        key={columnIndex}
                        text={
                          typeof rowData === 'string'
                            ? rowData
                            : 'Not available'
                        }
                      />
                    );
                  case 'linkText':
                    return (
                      <IconText
                        key={columnIndex}
                        href={typeof rowData === 'string' ? rowData : ''}
                      />
                    );

                  case 'multipleChips':
                    if (isStringArray(rowData)) {
                      return (
                        <MultipleChips
                          key={`${columnIndex}-${rowData[0]}`}
                          elements={rowData}
                        />
                      );
                    }
                }
              })}
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </StyledTableContainer>
  );
};
