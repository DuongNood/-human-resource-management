'use client';

import { ShieldCheckIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import { useRouter, useSearchParams } from 'next/navigation';

export default function SignInPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';
  const isAdminRoute = callbackUrl.startsWith('/admin');
  const suggestedRole = isAdminRoute ? 'admin' : 'employee';

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-emerald-50 via-white to-teal-50" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100/40 via-transparent to-transparent" />

      <div className="relative flex min-h-screen flex-col items-center justify-center px-4">
        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          Đăng nhập
        </h1>
        <p className="mb-10 text-gray-600">
          Chọn vai trò để đăng nhập
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
          <button
            type="button"
            onClick={() =>
              router.push(
                `/adminLogin?callbackUrl=${encodeURIComponent(callbackUrl)}`
              )
            }
            className="group flex items-center gap-4 rounded-2xl border border-gray-200/80 bg-white/90 px-8 py-5 shadow-lg shadow-gray-200/50 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-200/30"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/25">
              <ShieldCheckIcon className="h-6 w-6 text-white" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-900">Quản trị viên</p>
              <p className="text-sm text-gray-500">Truy cập khu vực quản trị</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() =>
              router.push(
                `/employeeLogin?callbackUrl=${encodeURIComponent(callbackUrl)}`
              )
            }
            className="group flex items-center gap-4 rounded-2xl border border-gray-200/80 bg-white/90 px-8 py-5 shadow-lg shadow-gray-200/50 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-200/30"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 shadow-lg shadow-teal-500/25">
              <UserGroupIcon className="h-6 w-6 text-white" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-900">Nhân viên</p>
              <p className="text-sm text-gray-500">Chấm công & thông tin cá nhân</p>
            </div>
          </button>
        </div>

        <p className="mt-10 text-sm text-gray-500">
          Bạn đang cố truy cập trang{' '}
          <span className="font-medium text-gray-700">
            {suggestedRole === 'admin' ? 'quản trị' : 'nhân viên'}
          </span>
        </p>
      </div>
    </div>
  );
}
