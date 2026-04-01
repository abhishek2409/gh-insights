"use client";

import { use } from "react";
import {
  useRepo,
  formatNumber,
  timeAgo,
  StateCard,
  DataRow,
  Skeleton,
} from "@/features/github";
import { Badge } from "@/components/ui";
import { FaExclamationTriangle, FaEye, FaStar } from "react-icons/fa";
import { FaCodeFork } from "react-icons/fa6";

interface PageProps {
  params: Promise<{ owner: string; repo: string }>;
}

export default function OverviewPage({ params }: PageProps) {
  const { owner, repo } = use(params);
  const { data, isLoading, error } = useRepo(owner, repo);

  if (isLoading) return <Skeleton />;
  if (error)
    return (
      <div className="text-sm text-red-500">{(error as Error).message}</div>
    );
  if (!data) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900">{data.full_name}</h1>
        {data.description && (
          <p className="mt-1 text-sm text-gray-600">{data.description}</p>
        )}
        {data.topics.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {data.topics.map((t) => (
              <Badge key={t} t={t} />
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          {
            label: "Stars",
            value: formatNumber(data.stargazers_count),
            icon: <FaStar className="text-yellow-500 w-5 h-5" />,
          },
          {
            label: "Forks",
            value: formatNumber(data.forks_count),
            icon: <FaCodeFork className="text-green-400 w-5 h-5" />,
          },
          {
            label: "Watchers",
            value: formatNumber(data.watchers_count),
            icon: <FaEye className="text-blue-950 w-5 h-5" />,
          },
          {
            label: "Open Issues",
            value: formatNumber(data.open_issues_count),
            icon: <FaExclamationTriangle className="text-red-500 w-5 h-5" />,
          },
        ].map(({ label, value, icon }) => (
          <StateCard key={label} label={label} value={value} icon={icon} />
        ))}
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-2 text-sm">
        <DataRow label="Language" value={data.language ?? "—"} />
        <DataRow label="Default branch" value={data.default_branch} />
        <DataRow label="License" value={data.license?.name ?? "—"} />
        <DataRow label="Visibility" value={data.visibility} />
        <DataRow label="Last push" value={timeAgo(data.pushed_at)} />
        <DataRow label="Created" value={timeAgo(data.created_at)} />
      </div>
    </div>
  );
}
