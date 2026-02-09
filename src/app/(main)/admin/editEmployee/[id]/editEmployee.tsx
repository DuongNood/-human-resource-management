'use client';

import { ArrowLeftIcon, PencilSquareIcon } from '@heroicons/react/24/outline';
import { zodResolver } from '@hookform/resolvers/zod';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/Common/Card/card';
import Loading from '@/components/Common/Loading/loading';
import { Input } from '@/components/Common/Input/input';
import { useEditEmployee } from '../useEdit';
import {
  EmployeeValidation,
  type EmployeeValidationType,
} from '@/validations/EmployeeValidation';
import { formPosition, formUser } from '../constants';

export default function EditEmployee() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const { editEmployee, getEmployeeById } = useEditEmployee();
  const [isLoading, setIsLoading] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<EmployeeValidationType>({
    resolver: zodResolver(EmployeeValidation),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      joinDate: '',
      position: 'Nhân viên',
      department: 'Kinh doanh',
      status: 'true',
    },
  });

  useEffect(() => {
    const fetchEmployee = async () => {
      if (!id) {
        setIsLoading(false);
        return;
      }
      try {
        const data = await getEmployeeById(id);
        if (data) {
          const formattedData = {
            name: data.name ?? '',
            email: data.email ?? '',
            phone: String(data.phone ?? ''),
            joinDate: data.joinDate
              ? new Date(data.joinDate).toISOString().split('T')[0]
              : '',
            position: (data.position as EmployeeValidationType['position']) ?? 'Nhân viên',
            department: (data.department as EmployeeValidationType['department']) ?? 'Kinh doanh',
            status: data.status === true || data.status === 'true' ? 'true' : 'false',
          };
          reset(formattedData);
        }
      } catch (error) {
        console.error('Lỗi khi lấy dữ liệu nhân viên:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEmployee();
  }, [id, getEmployeeById, reset]);

  const onSubmit = async (data: EmployeeValidationType) => {
    if (!id) return;
    try {
      await editEmployee(id, data);
      router.push('/admin/employee');
    } catch (error) {
      console.error('Lỗi khi cập nhật nhân viên:', error);
    }
  };

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-6">
      <button
        type="button"
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-600 transition-colors hover:text-emerald-600"
      >
        <ArrowLeftIcon className="h-5 w-5" />
        Quay lại danh sách
      </button>

      <Card className="overflow-hidden border-0 bg-gradient-to-br from-emerald-50 to-teal-50 shadow-lg shadow-gray-200/50">
        <CardHeader className="border-b border-emerald-200/50">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/25">
              <PencilSquareIcon className="h-7 w-7 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold text-gray-900">
                Chỉnh sửa nhân viên
              </CardTitle>
              <p className="text-gray-600">
                Cập nhật thông tin nhân viên trong hệ thống
              </p>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card className="overflow-hidden border-0 shadow-lg shadow-gray-200/50">
        <CardHeader className="border-b border-gray-100">
          <h2 className="text-xl font-bold">Thông tin nhân viên</h2>
          <p className="text-sm text-gray-500">
            Các trường đánh dấu (*) là bắt buộc
          </p>
        </CardHeader>
        <CardContent className="p-6">
          {isLoading ? (
            <Loading />
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div>
                <h3 className="mb-4 text-lg font-semibold text-gray-800">
                  Thông tin cá nhân
                </h3>
                <div className="grid gap-6 sm:grid-cols-2">
                  {formUser.map((field) => (
                    <div key={field.name}>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        {field.label}
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                          {field.icon}
                        </span>
                        <Input
                          type={field.type === 'Date' ? 'date' : field.type}
                          {...register(field.name as keyof EmployeeValidationType)}
                          className={`w-full rounded-xl border-gray-300 py-2.5 pl-10 pr-4 focus:border-emerald-500 focus:ring-emerald-500/20 ${
                            errors[field.name as keyof EmployeeValidationType]
                              ? 'border-red-500'
                              : ''
                          }`}
                          placeholder={`Nhập ${field.label.toLowerCase().replace('*', '').trim()}`}
                        />
                      </div>
                      {errors[field.name as keyof EmployeeValidationType] && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors[field.name as keyof EmployeeValidationType]?.message}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-lg font-semibold text-gray-800">
                  Thông tin công việc
                </h3>
                <div className="grid gap-6 sm:grid-cols-2">
                  {formPosition.map((field) => (
                    <div key={field.name}>
                      <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
                        <span className="text-gray-400">{field.icon}</span>
                        {field.label}
                      </label>
                      <select
                        {...register(field.name as keyof EmployeeValidationType)}
                        className={`w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 ${
                          errors[field.name as keyof EmployeeValidationType]
                            ? 'border-red-500'
                            : ''
                        }`}
                      >
                        <option value="">
                          Chọn {field.label.replace('*', '').toLowerCase()}
                        </option>
                        {field.options.map((option) => (
                          <option key={option} value={option}>
                            {option === 'true'
                              ? 'Đang hoạt động'
                              : option === 'false'
                                ? 'Tạm nghỉ'
                                : option}
                          </option>
                        ))}
                      </select>
                      {errors[field.name as keyof EmployeeValidationType] && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors[field.name as keyof EmployeeValidationType]?.message}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`rounded-xl px-6 py-2.5 font-semibold text-white shadow-lg transition-all disabled:opacity-60 ${
                    isSubmitting
                      ? 'cursor-not-allowed bg-gray-400'
                      : 'bg-gradient-to-r from-emerald-500 to-teal-600 shadow-emerald-500/25 hover:shadow-emerald-500/40'
                  }`}
                >
                  {isSubmitting ? 'Đang cập nhật...' : 'Cập nhật nhân viên'}
                </button>
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="rounded-xl border border-gray-300 px-6 py-2.5 font-medium text-gray-700 transition-colors hover:bg-gray-50"
                >
                  Hủy
                </button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
