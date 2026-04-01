import { useQuery } from "@tanstack/react-query";
import { githubApi } from "@/features/github/api/github";

export function useRepo(owner: string, repo: string) {
  return useQuery({
    queryKey: ["repo", owner, repo],
    queryFn: () => githubApi.getRepo(owner, repo),
    enabled: Boolean(owner && repo),
  });
}

export function useContributors(owner: string, repo: string) {
  return useQuery({
    queryKey: ["contributors", owner, repo],
    queryFn: () => githubApi.getContributors(owner, repo),
    enabled: Boolean(owner && repo),
  });
}

export function usePullRequests(
  owner: string,
  repo: string,
  state: "open" | "closed" | "all" = "open",
) {
  return useQuery({
    queryKey: ["pulls", owner, repo, state],
    queryFn: () => githubApi.getPullRequests(owner, repo, state),
    enabled: Boolean(owner && repo),
  });
}

export function useIssues(
  owner: string,
  repo: string,
  state: "open" | "closed" | "all" = "open",
) {
  return useQuery({
    queryKey: ["issues", owner, repo, state],
    queryFn: () => githubApi.getIssues(owner, repo, state),
    enabled: Boolean(owner && repo),
  });
}
