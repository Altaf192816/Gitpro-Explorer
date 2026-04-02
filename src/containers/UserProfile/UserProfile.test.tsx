import { Provider } from 'react-redux';
import {
  BrowserRouter as Router,
  MemoryRouter,
  Route,
  Routes,
} from 'react-router-dom';
import { ThemeProvider } from '@mui/material';

import { vi } from 'vitest';

import { Error } from '@components';
import { store, useGetUserByNameQuery as useGetUserQuery } from '@redux';
import { cleanup, render, screen } from '@testing-library/react';
import { getTheme } from '@theme';

import { errorConfig } from '../Error/Error.config';

import { UserProfile } from './UserProfile.container';

/**
 * mock implementation of the redux module for testing purposes and overrides the useGetUserByNameQuery hook to return mock data and behaviors
 */
vi.mock('@redux', async () => {
  const originalModule = await vi.importActual('@redux');
  let mockQueryCache: object;

  const useGetUserByNameQuery = () => {
    if (!mockQueryCache) {
      mockQueryCache = {
        data: null,
        isFetching: false,
        isError: false,
        refetch: vi.fn(),
      };
    }

    return mockQueryCache;
  };

  return {
    ...originalModule,
    useGetUserByNameQuery,
  };
});

/**
 * mock user data for testing the UserProfile component and contains user details like login, avatarUrl
 */
const mockUserData = {
  login: 'testUser',
  avatarUrl: 'https://example.com/avatar.jpg',
  followers: 100,
  following: 50,
  publicRepos: 20,
  bio: 'This is a user bio',
  location: 'San Francisco',
  id: 1,
  email: '',
  blog: '',
};

describe('UserProfile API Tests with Vitest (User Data)', () => {
  /**
   * cleanup after each test to avoid side effects and clears all mocks and resets the dom
   */
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('should render user profile and fetch user data', () => {
    /**
     * set mock data for useGetUserQuery and render the UserProfile component and verify that user details are correctly displayed in the dom
     */
    useGetUserQuery({
      name: 'testUser',
      token: 'valid-token',
    }).data = mockUserData;

    render(
      <Provider store={store}>
        <ThemeProvider theme={getTheme('dark')}>
          <Router>
            <UserProfile />
          </Router>
        </ThemeProvider>
      </Provider>,
    );

    /** verify that user details are correctly rendered*/
    expect(screen.getByText(`${mockUserData.followers}`)).toBeInTheDocument();
    expect(screen.getByText(`${mockUserData.following}`)).toBeInTheDocument();
    expect(screen.getByText(`${mockUserData.publicRepos}`)).toBeInTheDocument();
    expect(screen.getByText(mockUserData.bio)).toBeInTheDocument();
    expect(screen.getByText(mockUserData.location)).toBeInTheDocument();
  });

  it('should show loading spinner when fetching user data', () => {
    /**
     * set isFetching to true and render the UserProfile component and verify that a loading spinner is displayed in the dom
     */
    useGetUserQuery({
      name: 'testUser',
      token: 'valid-token',
    }).isFetching = true;

    render(
      <Provider store={store}>
        <ThemeProvider theme={getTheme('dark')}>
          <Router>
            <UserProfile />
          </Router>
        </ThemeProvider>
      </Provider>,
    );

    /** verify that the loading spinner is displayed*/
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('should handle error when user data fails to load', () => {
    /**
     * set isError to true and render the UserProfile component within a MemoryRouter and verify that the error message is displayed in the dom
     */
    useGetUserQuery({
      name: 'testUser',
      token: 'valid-token',
    }).isError = true;

    render(
      <Provider store={store}>
        <ThemeProvider theme={getTheme('dark')}>
          <MemoryRouter initialEntries={['/user/testUser']}>
            <Routes>
              <Route path='/user/:username' element={<UserProfile />} />
              <Route
                path='*'
                element={
                  <Error {...errorConfig.pageNotFound} onNavigate={() => {}} />
                }
              />
            </Routes>
          </MemoryRouter>
        </ThemeProvider>
      </Provider>,
    );

    /* verify that the error message is displayed*/
    const errorMessage = screen.getByText(/not found/i);
    expect(errorMessage).toBeInTheDocument();
  });
});
