# GH Insights

GH Insights is a Next.js app for exploring public GitHub repositories and experimenting with CI/CD workflows in a visual pipeline builder.

It has two main areas:

- GitHub repository insights for overview, issues, pull requests, and contributors
- A drag-and-drop pipeline builder with configurable workflow nodes and JSON import/export

## Features

- Search a public repository using `owner/repo` or a full GitHub URL
- View repository stats like stars, forks, watchers, issues, language, license, and recent activity
- Browse open, closed, or all issues and pull requests
- Inspect top contributors for a repository
- Build visual pipelines with trigger, build, test, lint, deploy, notify, condition, and approval nodes
- Simulate pipeline execution with animated run states
- Export and import pipelines as JSON

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- TanStack Query
- React Flow (`@xyflow/react`)
- Flowbite React

## Getting Started

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Open `http://localhost:3000` in your browser.

## Environment Variables

The app works without authentication for public GitHub data, but GitHub rate limits unauthenticated requests heavily.

Create `.env.local` and add:

```env
NEXT_PUBLIC_GITHUB_TOKEN=your_github_personal_access_token
```

This increases GitHub API limits for local development.

## Available Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
```

## App Structure

- `/` - landing page with repository search and entry point to the pipeline builder
- `/repo/[owner]/[repo]/overview` - repository summary and stats
- `/repo/[owner]/[repo]/issues` - issues list with state filters
- `/repo/[owner]/[repo]/pulls` - pull requests list with state filters
- `/repo/[owner]/[repo]/contributors` - contributors list
- `/builder` - visual pipeline builder

## Notes

- Repository data is fetched from the public GitHub REST API
- The insights views are built around public repositories
- Pipeline execution is currently a visual simulation, not a real CI runner
