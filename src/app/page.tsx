'use client';

import { UserGroupIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-emerald-50 via-white to-teal-50" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100/40 via-transparent to-transparent" />
      <div className="fixed top-0 right-0 h-96 w-96 rounded-full bg-emerald-200/30 blur-3xl" />
      <div className="fixed bottom-0 left-0 h-64 w-64 rounded-full bg-teal-200/30 blur-3xl" />

      {/* Content */}
      <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-4xl">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="mb-3 bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-5xl">
              Hệ thống Quản lý Nhân viên
            </h1>
            <p className="text-lg text-gray-600">
              Chọn vai trò để đăng nhập vào hệ thống
            </p>
          </div>

          {/* Cards */}
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {/* Admin Card */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => router.push('/adminLogin')}
              onKeyDown={(e) => e.key === 'Enter' && router.push('/adminLogin')}
              className="auth-card group cursor-pointer p-8"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/25 transition-transform group-hover:scale-110">
                <ShieldCheckIcon className="h-8 w-8 text-white" />
              </div>
              <h2 className="mb-2 text-xl font-bold text-gray-900 md:text-2xl">
                Quản trị viên
              </h2>
              <p className="mb-6 text-gray-600">
                Quản lý nhân viên và chấm công
              </p>
              <ul className="mb-6 space-y-2.5 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Quản lý danh sách nhân viên
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Xem báo cáo chấm công
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Quản lý phòng ban
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Cấu hình hệ thống
                </li>
              </ul>
              <span className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-3 font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all group-hover:shadow-emerald-500/40">
                Đăng nhập Quản trị
              </span>
            </div>

            {/* Employee Card */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => router.push('/employeeLogin')}
              onKeyDown={(e) => e.key === 'Enter' && router.push('/employeeLogin')}
              className="auth-card group cursor-pointer p-8"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 shadow-lg shadow-teal-500/25 transition-transform group-hover:scale-110">
                <UserGroupIcon className="h-8 w-8 text-white" />
              </div>
              <h2 className="mb-2 text-xl font-bold text-gray-900 md:text-2xl">
                Nhân viên
              </h2>
              <p className="mb-6 text-gray-600">
                Chấm công và xem thông tin cá nhân
              </p>
              <ul className="mb-6 space-y-2.5 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                  Check-in / Check-out
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                  Xem lịch sử chấm công
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                  Xem thống kê công việc
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                  Cập nhật thông tin cá nhân
                </li>
              </ul>
              <span className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-teal-500 to-cyan-600 px-4 py-3 font-semibold text-white shadow-lg shadow-teal-500/25 transition-all group-hover:shadow-teal-500/40">
                Đăng nhập Nhân viên
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
