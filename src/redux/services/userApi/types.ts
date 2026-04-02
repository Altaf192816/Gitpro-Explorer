export type UserData = {
  /**
   * login name of the login user
   */
  login: string;
  /**
   * unique id of login user
   */
  id: number;
  /**
   * image source of login user profile
   */
  avatar_url: string;
  /**
   * name of login user
   */
  name: string;
};

export type UserInfo = {
  /**
   * url of user github profile
   */
  htmlUrl: string;
  /**
   * login name of the login user
   */
  login: string;
  /**
   * image source of login user profile
   */
  avatarUrl: string;
  /**
   * unique id of login user
   */
  id: number;
};

export type UserDetailData = UserData & {
  /**
   * email of the user
   */
  email: string;
  /**
   * number of followers that follow the user
   */
  followers: number;
  /**
   * number of users the user is following
   */
  following: number;
  /**
   * location of the user
   */
  location: string;
  /**
   * bio data of the user
   */
  bio: string;
  /**
   * number of public repositories
   */
  public_repos: number;
  /**
   * blog URL of the user
   */
  blog: string;
};

export type UserDetailInfo = UserInfo & {
  /**
   * email of the user
   */
  email: string;
  /**
   * number of followers that follow the user
   */
  followers: number;
  /**
   * number of users the user is following
   */
  following: number;
  /**
   * location of the user
   */
  location: string;
  /**
   * bio data of the user
   */
  bio: string;
  /**
   * number of public repositories
   */
  publicRepos: number;
  /**
   * blog URL of the user
   */
  blog: string;
};

export type RepositoriesData = {
  /**
   * name of the repositories
   */
  name: string;
  /**
   * star count of the repositories
   */
  stargazers_count: number;
  /**
   * fork count of the repositories
   */
  forks_count: number;
  /**
   * number of issue that is active in the repositories
   */
  open_issues_count: number;
  /**
   * main programming language that repositories is made of
   */
  language: string;
  /**
   * link to the repositories
   */
  html_url: string;
  /**
   * topics include in the repositories
   */
  topics: string[];
  /**
   * true if repositories is private and false if repositories is public
   */
  private: boolean;
};

export type RepositoriesInfo = {
  /**
   * name of the repositories
   */
  name: string;
  /**
   * star count of the repositories
   */
  stargazersCount: number;
  /**
   * fork count of the repositories
   */
  forksCount: number;
  /**
   * number of issues that are active in the repositories
   */
  openIssuesCount: number;
  /**
   * main programming language that the repository is made of
   */
  language: string;
  /**
   * link to the repository
   */
  htmlUrl: string;
  /**
   * topics included in the repository
   */
  topics: string[];
  /**
   * true if repository is private and false if repository is public
   */
  private: boolean;
};
