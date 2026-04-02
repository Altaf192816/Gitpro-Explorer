import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { COMMON_CONSTANTS } from '@constants';

import { API_CONSTANTS } from './constant';
import { ENDPOINTS } from './endPoints';
import {
  RepositoriesData,
  RepositoriesInfo,
  UserData,
  UserDetailData,
  UserDetailInfo,
  UserInfo,
} from './types';

export const userApi = createApi({
  reducerPath: 'userApi',
  tagTypes: ['GetFollowingList'],
  baseQuery: fetchBaseQuery({
    baseUrl: ENDPOINTS.BASE_URL,
  }),
  endpoints: (builder) => ({
    getUser: builder.query<UserData, string>({
      query: (token) => ({
        url: ENDPOINTS.USER.USER,
        method: 'GET',
        headers: {
          Authorization: `token ${token}`,
        },
      }),
    }),
    followUser: builder.mutation<void, { name: string; token: string }>({
      query: ({ name, token }) => ({
        url: `${ENDPOINTS.USER.USER}/${ENDPOINTS.FOLLOW.FOLLOWING}/${name}`,
        method: 'PUT',
        headers: {
          Authorization: `token ${token}`,
        },
      }),
      invalidatesTags: ['GetFollowingList'],
    }),
    unFollowUser: builder.mutation<void, { name: string; token: string }>({
      query: ({ name, token }) => ({
        url: `${ENDPOINTS.USER.USER}/${ENDPOINTS.FOLLOW.FOLLOWING}/${name}`,
        method: 'DELETE',
        headers: {
          Authorization: `token ${token}`,
        },
      }),
      invalidatesTags: ['GetFollowingList'],
    }),
    getFollowingList: builder.query<
      Array<Omit<UserInfo, 'htmlUrl'>>,
      { name: string; token: string; page: number; perPage?: number }
    >({
      query: ({ name, token, page, perPage }) => ({
        url: `${ENDPOINTS.USER.USERS}/${name}/${ENDPOINTS.FOLLOW.FOLLOWING}`,
        method: 'GET',
        headers: {
          Authorization: `token ${token}`,
        },
        params: {
          per_page: perPage || API_CONSTANTS.FOLLOW_PER_PAGE_COUNT,
          page,
        },
      }),
      transformResponse: (response: Array<UserData>) =>
        response.map((data) => ({
          login: data.login,
          name: data.name,
          id: data.id,
          avatarUrl: data.avatar_url,
        })),
      providesTags: ['GetFollowingList'],
    }),
    getFollowersList: builder.query<
      Array<Omit<UserInfo, 'htmlUrl'>>,
      { name: string; token: string; page: number; perPage?: number }
    >({
      query: ({ name, token, page, perPage }) => ({
        url: `${ENDPOINTS.USER.USERS}/${name}/${ENDPOINTS.FOLLOW.FOLLOWER}`,
        method: 'GET',
        headers: {
          Authorization: `token ${token}`,
        },
        params: {
          per_page: perPage || API_CONSTANTS.FOLLOW_PER_PAGE_COUNT,
          page,
        },
      }),
      transformResponse: (response: Array<UserData>) =>
        response.map((data) => ({
          login: data.login,
          name: data.name,
          id: data.id,
          avatarUrl: data.avatar_url,
        })),
    }),
    getRandomUsers: builder.query<
      UserInfo[],
      { id: number; randomUsers: number; token: string }
    >({
      query: ({ id, randomUsers, token }) => ({
        url: ENDPOINTS.USER.USERS,
        method: 'GET',
        params: {
          per_page: randomUsers,
          since: id,
        },
        headers: {
          Authorization: `token ${token}`,
        },
      }),
      transformResponse: (response: Array<UserData & { html_url: string }>) =>
        response.map((data) => ({
          login: data.login,
          name: data.name,
          id: data.id,
          avatarUrl: data.avatar_url,
          htmlUrl: data.html_url,
        })),
    }),
    getUsers: builder.query<UserData[], { name: string; token: string }>({
      query: ({ name, token }) => ({
        url: ENDPOINTS.USER.SEARCHED_USERS,
        params: {
          q: `${name} in:login`,
          per_page: COMMON_CONSTANTS.SEARCH_RESULTS,
        },
        headers: {
          Authorization: `token ${token}`,
        },
      }),
      transformResponse: (response: { items: UserData[] }) => response.items,
    }),
    getUserByName: builder.query<
      Omit<UserDetailInfo, 'htmlUrl'>,
      { name: string; token: string }
    >({
      query: ({ name, token }) => ({
        url: `${ENDPOINTS.USER.USERS}/${name}`,
        method: 'GET',
        headers: {
          Authorization: `token ${token}`,
        },
      }),
      transformResponse: (data: UserDetailData) => ({
        bio: data.bio,
        blog: data.blog,
        email: data.email,
        followers: data.followers,
        following: data.following,
        id: data.id,
        location: data.location,
        login: data.login,
        avatarUrl: data.avatar_url,
        publicRepos: data.public_repos,
      }),
    }),
    getRepositoriesApi: builder.query<
      RepositoriesInfo[],
      { name: string; token: string; perPage: number; page: number }
    >({
      query: ({ name, token, perPage, page }) => ({
        url: `${ENDPOINTS.USER.USERS}/${name}/${ENDPOINTS.REPOSITORIES.REPOSITORIES}`,
        method: 'GET',
        headers: {
          Authorization: `token ${token}`,
        },
        params: {
          per_page: perPage,
          page,
        },
      }),
      transformResponse: (response: RepositoriesData[]) =>
        response.map((data) => ({
          language: data.language,
          name: data.name,
          private: data.private,
          topics: data.topics,
          openIssuesCount: data.open_issues_count,
          forksCount: data.forks_count,
          htmlUrl: data.html_url,
          stargazersCount: data.stargazers_count,
        })),
    }),
  }),
});

export const {
  useLazyGetUserQuery,
  useFollowUserMutation,
  useUnFollowUserMutation,
  useGetFollowingListQuery,
  useGetRandomUsersQuery,
  useLazyGetUsersQuery,
  useGetFollowersListQuery,
  useGetRepositoriesApiQuery,
  useGetUserByNameQuery,
} = userApi;
