"use client";

import { use, useState } from "react";
import { usePullRequests, timeAgo, Skeleton } from "@/features/github";
import { Tab } from "@/components/ui";

interface PageProps {
  params: Promise<{ owner: string; repo: string }>;
}

type State = "open" | "closed" | "all";

const states = ["open", "closed", "all"] as State[];

export default function PullsPage({ params }: PageProps) {
  const { owner, repo } = use(params);
  const [state, setState] = useState<State>("open");
  const { data, isLoading, error } = usePullRequests(owner, repo, state);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Pull Requests</h2>
        <div className="flex border border-gray-200 rounded-lg overflow-hidden text-xs">
          {states.map((s) => (
            <Tab<State> key={s} s={s} state={state} setState={setState} />
          ))}
        </div>
      </div>

      {isLoading && <Skeleton />}
      {error && (
        <div className="text-sm text-red-500">{(error as Error).message}</div>
      )}
      {data && (
        <div className="space-y-2">
          {data.length === 0 && (
            <p className="text-sm text-gray-500">No {state} pull requests.</p>
          )}
          {data.map((pr) => (
            <a
              key={pr.id}
              href={pr.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white border border-gray-200 rounded-lg px-4 py-3 hover:border-gray-300 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`shrink-0 inline-block w-2 h-2 rounded-full ${
                      pr.merged_at
                        ? "bg-purple-500"
                        : pr.state === "open"
                          ? "bg-green-500"
                          : "bg-red-500"
                    }`}
                  />
                  <span className="text-sm font-medium text-gray-900 truncate">
                    {pr.title}
                  </span>
                  {pr.draft && (
                    <span className="shrink-0 text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                      Draft
                    </span>
                  )}
                </div>
                <span className="shrink-0 text-xs text-gray-400">
                  #{pr.number}
                </span>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                by {pr.user.login} · {timeAgo(pr.created_at)}
              </p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
