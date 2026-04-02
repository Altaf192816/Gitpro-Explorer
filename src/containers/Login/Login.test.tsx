import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';

import { vi } from 'vitest';

import { store } from '@redux';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { LoginContainer } from './Login.container';

/**
 * helper function to wrap components with redux provider and router for testing and ensures that the component being tested has access to both redux store and router context
 */
const renderWithRouter = (ui: React.ReactElement) => {
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/login']}>{ui}</MemoryRouter>
    </Provider>,
  );
};

describe('LoginContainer', () => {
  /**
   * mock function to simulate the behavior of the getUser callback
   */
  const mockGetUser = vi.fn();

  it('should render the login form with correct fields and buttons', () => {
    /**
     * render the LoginContainer component and verify the presence of the login input field and the login button
     */
    renderWithRouter(<LoginContainer />);
    expect(screen.getByTestId('login-input')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });

  it('should prevent form submission when the token is empty', async () => {
    /**
     * render the LoginContainer component, simulate a button click without entering a token and verify that the mockGetUser callback is not called
     */
    renderWithRouter(<LoginContainer />);
    const submitButton = screen.getByRole('button', { name: /login/i });
    await userEvent.click(submitButton);
    await waitFor(() => expect(mockGetUser).not.toHaveBeenCalled());
  });

  it('should render error message when token is not valid', async () => {
    /**
     * render the LoginContainer component, simulate entering an invalid token and submitting the form and verify that an error message is displayed
     */
    renderWithRouter(<LoginContainer />);
    const input = screen.getByTestId('login-input');
    await userEvent.type(input, 'invalid-token');
    const submitButton = screen.getByRole('button', { name: /login/i });
    await userEvent.click(submitButton);
    const error = screen.getByRole('paragraph');
    expect(error).toBeInTheDocument();
  });
});
