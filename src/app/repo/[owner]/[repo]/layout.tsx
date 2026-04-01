import { Sidebar } from "@/components/layout/Sidebar";
import { GithubSidebar, RepoSearch } from "@/features/github";

interface RepoLayoutProps {
  children: React.ReactNode;
  params: Promise<{ owner: string; repo: string }>;
}

export default async function RepoLayout({
  children,
  params,
}: RepoLayoutProps) {
  const { owner, repo } = await params;

  return (
    <div className="flex flex-col px-6">
      <div className="flex items-center justify-end border-b border-gray-200 py-4 mb-6 sticky top-0 bg-white z-40">
        <RepoSearch owner={owner} repo={repo} />
      </div>
      <div className="flex w-full mx-auto flex-col md:flex-row">
        <Sidebar>
          <GithubSidebar owner={owner} repo={repo} />
        </Sidebar>
        <div className="flex-1 p-6 overflow-auto">{children}</div>
      </div>
    </div>
  );
}
