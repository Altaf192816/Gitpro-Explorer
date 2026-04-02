import { Provider } from 'react-redux';

import { store } from '@redux';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { SearchBar } from './SearchBar.component';

/**
 * helper function to wrap components with redux provider for testing.
 * ensures that the component being tested has access to the redux store.
 */
const renderWithProvider = (children: React.ReactElement) => {
  render(<Provider store={store}>{children}</Provider>);
};

describe('SearchBar', () => {
  /**
   * mock functions to simulate the behavior of callback props and used to verify interactions with the component
   */
  const mockOnInputChange = vi.fn();
  const mockOnClickListItem = vi.fn();

  /**
   * mock renderOption function to customize how options are rendered and this example renders options as buttons and attaches a click handler
   */
  const mockRenderOption = vi.fn((_, option: { id: number; label: string }) => (
    <button key={option.id} onClick={mockOnClickListItem}>
      {option.label}
    </button>
  ));

  /**
   * default props for the SearchBar component and these props are shared across multiple test cases
   */
  const defaultProps = {
    options: [
      { id: 1, label: 'Option 1' },
      { id: 2, label: 'Option 2' },
    ],
    isLoading: false,
    isSuccess: true,
    onInputChange: mockOnInputChange,
    onClickListItem: mockOnClickListItem,
    placeholder: 'Search...',
    noOptionsText: 'No options available',
    renderOption: mockRenderOption,
  };

  it('should render the SearchBar with correct placeholder', () => {
    /**
     * render the SearchBar with default props and verify that the input field with the correct placeholder is present
     */
    renderWithProvider(<SearchBar {...defaultProps} />);
    const input = screen.getByPlaceholderText('Search...');
    expect(input).toBeInTheDocument();
  });

  it('should show a loading spinner when isLoading is true', () => {
    /**
     * render the SearchBar with the isLoading prop set to true and verify that a loading spinner is displayed
     */
    renderWithProvider(<SearchBar {...defaultProps} isLoading={true} />);
    const spinner = screen.getByRole('progressbar');
    expect(spinner).toBeInTheDocument();
  });

  it('should call onInputChange when input value changes', async () => {
    /**
     * render the SearchBar and simulate typing into the input field and verify that the onInputChange callback is invoked
     */
    renderWithProvider(<SearchBar {...defaultProps} />);
    const input = screen.getByPlaceholderText('Search...');
    await userEvent.type(input, 'New search query');
    await waitFor(() => expect(mockOnInputChange).toHaveBeenCalled());
  });

  it('should call onClickListItem when an option is clicked', async () => {
    /**
     * render the SearchBar, simulate typing to filter options,click on a specific option,verify that the onClickListItem and callback is invoked
     */
    renderWithProvider(<SearchBar {...defaultProps} />);
    const input = screen.getByPlaceholderText('Search...');
    await userEvent.type(input, 'Option 1');
    const option = await screen.findByText('Option 1');
    await userEvent.click(option);
    await waitFor(() => expect(mockOnClickListItem).toHaveBeenCalled());
  });

  it('should show "No options available" text when there are no options', async () => {
    /**
     * render the SearchBar with an empty options array and verify that the "No options available" message is displayed
     */
    renderWithProvider(
      <SearchBar {...defaultProps} options={[]} isSuccess={true} />,
    );
    const input = screen.getByPlaceholderText('Search...');
    await userEvent.click(input);
    const noOptionsText = screen.getByText('No options available');
    expect(noOptionsText).toBeInTheDocument();
  });

  it('should render custom option using renderOption function', async () => {
    /**
     * render the SearchBar and verify that the custom renderOption and function is invoked to render options
     */
    renderWithProvider(<SearchBar {...defaultProps} />);
    const input = screen.getByPlaceholderText('Search...');
    await userEvent.click(input);
    expect(mockRenderOption).toHaveBeenCalled();
  });
});
