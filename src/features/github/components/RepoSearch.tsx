"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getRepoURL, parseRepoInput } from "@/features/github";

interface RepoSearchProps {
  owner?: string;
  repo?: string;
}

export function RepoSearch({ owner, repo }: RepoSearchProps) {
  const [value, setValue] = useState(() => getRepoURL(owner ?? "", repo ?? ""));
  const [error, setError] = useState("");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = parseRepoInput(value);
    if (!parsed) {
      setError("Enter a valid repo, e.g. facebook/react");
      return;
    }
    setError("");
    router.push(`/repo/${parsed.owner}/${parsed.repo}/overview`);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg">
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setError("");
          }}
          placeholder="owner/repo or GitHub URL"
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-200 transition-all"
          autoFocus
        />
        <button
          type="submit"
          className="px-5 py-2.5 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors font-medium"
        >
          Search
        </button>
      </div>
      {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
    </form>
  );
}
