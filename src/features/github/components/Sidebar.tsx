"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Overview", slug: "overview" },
  { label: "Contributors", slug: "contributors" },
  { label: "Pull Requests", slug: "pulls" },
  { label: "Issues", slug: "issues" },
] as const;

interface GithubSidebarProps {
  owner: string;
  repo: string;
}

export function GithubSidebar({ owner, repo }: GithubSidebarProps) {
  const pathname = usePathname();
  const base = `/repo/${owner}/${repo}`;

  return (
    <>
      <div className="px-4 mb-4">
        <p className="text-xs text-gray-500 truncate">{owner}</p>
        <p className="font-semibold text-gray-900 truncate">{repo}</p>
      </div>
      <nav className="space-y-0.5 px-2">
        {NAV_ITEMS.map(({ label, slug }) => {
          const href = `${base}/${slug}`;
          const active = pathname === href;
          return (
            <Link
              key={slug}
              href={href}
              className={clsx(
                `flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors duration-200`,
                {
                  "bg-gray-100 text-gray-900 font-medium": active,
                  "text-gray-600 hover:bg-gray-50 hover:text-gray-900": !active,
                },
              )}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
