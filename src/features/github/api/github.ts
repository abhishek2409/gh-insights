import type {
  GithubContributor,
  GithubIssue,
  GithubPullRequest,
  GithubRepo,
} from "@/features/github/types/github";

const BASE_URL = "https://api.github.com";

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(process.env.NEXT_PUBLIC_GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.NEXT_PUBLIC_GITHUB_TOKEN}` }
    : {}),
};

async function githubFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, { headers });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw Object.assign(new Error(error.message ?? "GitHub API error"), {
      status: res.status,
    });
  }
  return res.json() as Promise<T>;
}

export const githubApi = {
  getRepo: (owner: string, repo: string) =>
    githubFetch<GithubRepo>(`/repos/${owner}/${repo}`),

  getContributors: (owner: string, repo: string) =>
    githubFetch<GithubContributor[]>(`/repos/${owner}/${repo}/contributors`),

  getPullRequests: (
    owner: string,
    repo: string,
    state: "open" | "closed" | "all" = "open",
  ) =>
    githubFetch<GithubPullRequest[]>(
      `/repos/${owner}/${repo}/pulls?state=${state}&per_page=30`,
    ),

  getIssues: (
    owner: string,
    repo: string,
    state: "open" | "closed" | "all" = "open",
  ) =>
    githubFetch<GithubIssue[]>(
      `/repos/${owner}/${repo}/issues?state=${state}&per_page=30`,
    ),
};
