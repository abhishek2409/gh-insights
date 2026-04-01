"use client";

import { use } from "react";
import { useRepo } from "@/hooks/useGithub";
import { formatNumber, timeAgo } from "@/lib/utils";

interface PageProps {
  params: Promise<{ owner: string; repo: string }>;
}

export default function OverviewPage({ params }: PageProps) {
  const { owner, repo } = use(params);
  const { data, isLoading, error } = useRepo(owner, repo);

  if (isLoading) return <div className="text-sm text-gray-500">Loading...</div>;
  if (error) return <div className="text-sm text-red-500">{(error as Error).message}</div>;
  if (!data) return null;

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900">{data.full_name}</h1>
        {data.description && (
          <p className="mt-1 text-sm text-gray-600">{data.description}</p>
        )}
        {data.topics.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {data.topics.map((t) => (
              <span key={t} className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded-full">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Stars", value: formatNumber(data.stargazers_count) },
          { label: "Forks", value: formatNumber(data.forks_count) },
          { label: "Watchers", value: formatNumber(data.watchers_count) },
          { label: "Open Issues", value: formatNumber(data.open_issues_count) },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white border border-gray-200 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-2 text-sm">
        <Row label="Language" value={data.language ?? "—"} />
        <Row label="Default branch" value={data.default_branch} />
        <Row label="License" value={data.license?.name ?? "—"} />
        <Row label="Visibility" value={data.visibility} />
        <Row label="Last push" value={timeAgo(data.pushed_at)} />
        <Row label="Created" value={timeAgo(data.created_at)} />
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-500">{label}</span>
      <span className="text-gray-900 font-medium">{value}</span>
    </div>
  );
}
