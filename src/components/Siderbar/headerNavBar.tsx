'use client';

import { ArrowRightOnRectangleIcon, Bars3Icon } from '@heroicons/react/24/outline';
import { signOut } from 'next-auth/react';

export default function HeaderNavBar({
  onToggleSidebar,
  collapsed = false,
}: {
  onToggleSidebar: () => void;
  collapsed?: boolean;
}) {
  return (
    <header
      className={`fixed right-0 top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white/95 px-6 shadow-sm backdrop-blur-sm transition-all duration-300 ${
        collapsed ? 'left-20' : 'left-64'
      }`}
    >
      <button
        type="button"
        onClick={onToggleSidebar}
        className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
      >
        <Bars3Icon className="h-6 w-6" />
      </button>

      <button
        type="button"
        onClick={() => signOut({ callbackUrl: '/' })}
        className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-red-600"
      >
        <ArrowRightOnRectangleIcon className="h-5 w-5" />
        <span className="hidden sm:inline">Đăng xuất</span>
      </button>
    </header>
  );
}
