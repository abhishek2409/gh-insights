import { RepoSearch } from "@/features/github/components/RepoSearch";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex  items-center justify-center min-h-[calc(100vh-3.5rem)] px-4 gap-2">
      <div className="border-r border-gray-300 pr-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">GH Insights</h1>
          <p className="text-gray-500 text-sm">
            Explore any public GitHub repository
          </p>
        </div>
        <RepoSearch />
      </div>
      <div className="pl-8 text-center">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Pipeline Builder
          </h1>
          <p className="text-gray-500 text-sm">
            Create and manage your CI/CD pipelines with ease
          </p>
        </div>
        <Link
          href="/builder"
          className="text-violet-800 hover:text-violet-600 transition-colors"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
}
