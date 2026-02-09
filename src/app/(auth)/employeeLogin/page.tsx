'use client';

import { useSession } from 'next-auth/react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { LoginForm } from '@/components/Auth/LoginForm';

export default function EmployeeLoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'authenticated' && session?.user?.role === 'employee') {
      router.replace('/employee');
    }
  }, [session, status, router]);

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="size-10 animate-spin rounded-full border-4 border-teal-200 border-t-teal-600" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-emerald-50 via-white to-teal-50" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-100/40 via-transparent to-transparent" />
      <div className="fixed bottom-0 left-0 h-96 w-96 rounded-full bg-teal-200/30 blur-3xl" />
      <div className="relative flex min-h-screen items-center justify-center p-4">
        <LoginForm
          role="employee"
          title="Đăng nhập Nhân viên"
          redirectTo="/employee"
        />
      </div>
    </div>
  );
}
