import { Search } from '@mui/icons-material';
import {
  Autocomplete,
  autocompleteClasses,
  CircularProgress,
  TextField,
  useTheme,
} from '@mui/material';

import { useAppDispatch } from '@hooks';
import { handleCloseBackdrop, handleOpenBackdrop } from '@redux';

import { SearchBarProps } from './SearchBar.types';

export const SearchBar = <T,>(props: SearchBarProps<T>) => {
  const {
    options,
    isLoading,
    onClickListItem,
    placeholder,
    noOptionsText,
    renderOption,
    onInputChange,
    isSuccess,
  } = props;

  /**hook */
  const {
    shadows,
    typography: { pxToRem },
  } = useTheme();
  const dispatch = useAppDispatch();

  return (
    <Autocomplete
      sx={{
        flexGrow: 1,
        zIndex: 11,

        [`& .${autocompleteClasses.inputRoot}`]: {
          boxShadow: shadows[2],
          maxHeight: pxToRem(40),
          borderRadius: pxToRem(16),
        },
      }}
      filterOptions={(x) => x}
      options={options || []}
      getOptionLabel={() => ''}
      autoComplete
      includeInputInList
      filterSelectedOptions
      autoHighlight
      onClose={() => dispatch(handleCloseBackdrop())}
      openOnFocus
      forcePopupIcon={false}
      clearOnBlur={false}
      noOptionsText={isSuccess ? noOptionsText : 'No option yet'}
      onChange={(_, newValue) => {
        if (newValue) {
          onClickListItem(newValue);
        }
      }}
      onInputChange={onInputChange}
      onOpen={() => dispatch(handleOpenBackdrop())}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder={placeholder}
          fullWidth
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {isLoading ? (
                  <CircularProgress color='inherit' size={20} />
                ) : null}
                {params.InputProps.endAdornment}
              </>
            ),
            startAdornment: <Search color='disabled' />,
          }}
        />
      )}
      renderOption={(listProps, option) => renderOption(listProps, option)}
    />
  );
};
