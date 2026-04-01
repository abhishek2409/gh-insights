export interface GithubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  owner: GithubUser;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  watchers_count: number;
  language: string | null;
  default_branch: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  topics: string[];
  visibility: string;
  license: { name: string } | null;
}

export interface GithubUser {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  type: string;
}

export interface GithubContributor extends GithubUser {
  contributions: number;
}

export interface GithubPullRequest {
  id: number;
  number: number;
  title: string;
  state: "open" | "closed";
  user: GithubUser;
  html_url: string;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  merged_at: string | null;
  body: string | null;
  labels: GithubLabel[];
  draft: boolean;
}

export interface GithubIssue {
  id: number;
  number: number;
  title: string;
  state: "open" | "closed";
  user: GithubUser;
  html_url: string;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  body: string | null;
  labels: GithubLabel[];
  comments: number;
  pull_request?: { url: string };
}

export interface GithubLabel {
  id: number;
  name: string;
  color: string;
}

export interface GithubApiError {
  message: string;
  status: number;
}
