export function Sidebar({ children }: { children: React.ReactNode }) {
  return (
    <aside className="w-full md:w-56 shrink-0 border-0 md:border-r md:border-gray-200 bg-white min-h-full py-4">
      {children}
    </aside>
  );
}
