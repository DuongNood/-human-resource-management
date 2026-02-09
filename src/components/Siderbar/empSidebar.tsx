'use client';

import {
  CalendarDaysIcon,
  ChartBarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props = {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
};

const menuItems = [
  { label: 'Check-in/Check-out', href: '/employee', icon: ClockIcon },
  { label: 'Lịch sử chấm công', href: '/employee/history', icon: CalendarDaysIcon },
  { label: 'Thống kê công việc', href: '/employee/statistical', icon: ChartBarIcon },
  { label: 'Thông tin cá nhân', href: '/employee/information', icon: UserCircleIcon },
];

export default function EmpSidebar({ collapsed, setCollapsed }: Props) {
  const pathname = usePathname();

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-teal-900/20 bg-gradient-to-b from-slate-900 to-slate-800 text-white shadow-xl transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
        {!collapsed && (
          <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-lg font-bold text-transparent">
            Nhân Viên
          </span>
        )}
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-lg p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          {collapsed ? (
            <ChevronRightIcon className="h-5 w-5" />
          ) : (
            <ChevronLeftIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${
                isActive
                  ? 'bg-teal-500/20 text-teal-300'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
