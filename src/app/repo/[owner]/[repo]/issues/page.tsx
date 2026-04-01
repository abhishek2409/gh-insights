"use client";

import { use, useState } from "react";
import { useIssues } from "@/hooks/useGithub";
import { timeAgo } from "@/lib/utils";

interface PageProps {
  params: Promise<{ owner: string; repo: string }>;
}

type State = "open" | "closed" | "all";

export default function IssuesPage({ params }: PageProps) {
  const { owner, repo } = use(params);
  const [state, setState] = useState<State>("open");
  const { data, isLoading, error } = useIssues(owner, repo, state);

  // GitHub issues API returns PRs too; filter them out
  const issues = data?.filter((i) => !i.pull_request);

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Issues</h2>
        <div className="flex border border-gray-200 rounded-lg overflow-hidden text-xs">
          {(["open", "closed", "all"] as State[]).map((s) => (
            <button
              key={s}
              onClick={() => setState(s)}
              className={`px-3 py-1.5 capitalize transition-colors ${
                state === s ? "bg-gray-900 text-white" : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {isLoading && <div className="text-sm text-gray-500">Loading...</div>}
      {error && <div className="text-sm text-red-500">{(error as Error).message}</div>}
      {issues && (
        <div className="space-y-2">
          {issues.length === 0 && (
            <p className="text-sm text-gray-500">No {state} issues.</p>
          )}
          {issues.map((issue) => (
            <a
              key={issue.id}
              href={issue.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white border border-gray-200 rounded-lg px-4 py-3 hover:border-gray-300 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`shrink-0 inline-block w-2 h-2 rounded-full ${
                      issue.state === "open" ? "bg-green-500" : "bg-red-500"
                    }`}
                  />
                  <span className="text-sm font-medium text-gray-900 truncate">{issue.title}</span>
                </div>
                <span className="shrink-0 text-xs text-gray-400">#{issue.number}</span>
              </div>
              <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                <span>by {issue.user.login} · {timeAgo(issue.created_at)}</span>
                {issue.comments > 0 && (
                  <span className="text-gray-400">{issue.comments} comments</span>
                )}
              </div>
              {issue.labels.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {issue.labels.map((l) => (
                    <span
                      key={l.id}
                      className="px-1.5 py-0.5 rounded text-xs font-medium"
                      style={{ backgroundColor: `#${l.color}22`, color: `#${l.color}` }}
                    >
                      {l.name}
                    </span>
                  ))}
                </div>
              )}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
