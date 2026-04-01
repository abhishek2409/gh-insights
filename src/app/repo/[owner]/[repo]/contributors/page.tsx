"use client";

import { use } from "react";
import Image from "next/image";
import { useContributors, formatNumber, Skeleton } from "@/features/github";

interface PageProps {
  params: Promise<{ owner: string; repo: string }>;
}

export default function ContributorsPage({ params }: PageProps) {
  const { owner, repo } = use(params);
  const { data, isLoading, error } = useContributors(owner, repo);

  if (isLoading) return <Skeleton />;
  if (error)
    return (
      <div className="text-sm text-red-500">{(error as Error).message}</div>
    );
  if (!data) return null;

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Contributors{" "}
        <span className="text-gray-400 font-normal text-sm">
          ({data.length})
        </span>
      </h2>
      <div className="space-y-2">
        {data.map((c) => (
          <a
            key={c.id}
            href={c.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-4 py-3 hover:border-gray-300 transition-colors"
          >
            <Image
              src={c.avatar_url}
              alt={c.login}
              width={32}
              height={32}
              className="rounded-full"
            />
            <span className="flex-1 text-sm font-medium text-gray-900">
              {c.login}
            </span>
            <span className="text-xs text-gray-500">
              {formatNumber(c.contributions)} commits
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
