"use client";

import { FcShop } from "react-icons/fc";

import Link from "next/link";

export function Header() {
  return (
    <header className="h-14 border-b border-gray-200 bg-white flex items-center px-6 gap-3 ">
      <Link
        href="/"
        className="flex items-center gap-2 text-gray-900 hover:text-gray-600 transition-colors"
      >
        <FcShop size={24} />
        <span className="font-semibold text-sm">
          GH Insights and Pipeline Builder
        </span>
      </Link>
    </header>
  );
}
