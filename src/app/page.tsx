import { RepoSearch } from "@/features/github/components/RepoSearch";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">GH Insights</h1>
        <p className="text-gray-500 text-sm">
          Explore any public GitHub repository
        </p>
      </div>
      <RepoSearch />
    </div>
  );
}
