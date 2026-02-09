'use client';

import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Input } from '@/components/Common/Input/input';

const LoginSchema = z.object({
  username: z.string().min(1, 'Tên đăng nhập là bắt buộc'),
  password: z.string().min(1, 'Mật khẩu là bắt buộc'),
});

type LoginFormValues = z.infer<typeof LoginSchema>;

type Props = {
  role: 'admin' | 'employee';
  title: string;
  redirectTo: string;
};

export function LoginForm({ role, title, redirectTo }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || redirectTo;
  const [error, setError] = useState<string | null>(null);

  const isAdmin = role === 'admin';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setError(null);
    try {
      const result = await signIn('credentials', {
        username: data.username,
        password: data.password,
        role,
        redirect: false,
      });

      if (result?.error) {
        setError('Tên đăng nhập hoặc mật khẩu không đúng');
        return;
      }

      router.push(callbackUrl);
      router.refresh();
    } catch {
      setError('Đã xảy ra lỗi. Vui lòng thử lại.');
    }
  };

  return (
    <div className="glass-panel w-full max-w-md border-gray-200/60 p-8 md:p-10">
      <h1 className="mb-2 bg-gradient-to-r from-emerald-700 to-teal-600 bg-clip-text text-2xl font-bold tracking-tight text-transparent">
        {title}
      </h1>
      <p className="mb-8 text-gray-500">Nhập thông tin để tiếp tục</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50/80 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Tên đăng nhập
          </label>
          <Input
            {...register('username')}
            type="text"
            placeholder="Nhập tên đăng nhập"
            className={`rounded-xl border-gray-300 bg-white/80 px-4 py-3 transition-colors focus:border-emerald-500 focus:ring-emerald-500/20 ${
              errors.username ? 'border-red-400' : ''
            }`}
          />
          {errors.username && (
            <p className="mt-1.5 text-sm text-red-600">{errors.username.message}</p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Mật khẩu
          </label>
          <Input
            {...register('password')}
            type="password"
            placeholder="Nhập mật khẩu"
            className={`rounded-xl border-gray-300 bg-white/80 px-4 py-3 transition-colors focus:border-emerald-500 focus:ring-emerald-500/20 ${
              errors.password ? 'border-red-400' : ''
            }`}
          />
          {errors.password && (
            <p className="mt-1.5 text-sm text-red-600">{errors.password.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full rounded-xl px-4 py-3.5 font-semibold text-white shadow-lg transition-all disabled:cursor-not-allowed disabled:opacity-60 ${
            isAdmin
              ? 'bg-gradient-to-r from-emerald-500 to-teal-600 shadow-emerald-500/25 hover:shadow-emerald-500/40'
              : 'bg-gradient-to-r from-teal-500 to-cyan-600 shadow-teal-500/25 hover:shadow-teal-500/40'
          }`}
        >
          {isSubmitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
        </button>
      </form>

      <Link
        href="/"
        className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-600 transition-colors hover:text-emerald-600"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Quay lại trang chủ
      </Link>
    </div>
  );
}
