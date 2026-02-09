'use client';

import {
  ChartBarIcon,
  CheckCircleIcon,
  UserGroupIcon,
  XCircleIcon,
} from '@heroicons/react/24/outline';
import { useMemo, useState } from 'react';

import AdminSidebar from '@/components/Siderbar/app-sidebar';
import HeaderNavBar from '@/components/Siderbar/headerNavBar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/Common/Card/card';
import Loading from '@/components/Common/Loading/loading';
import { useEmployee } from './employee/useEmployee';

const statConfig = [
  {
    title: 'Tổng Nhân Viên',
    icon: UserGroupIcon,
    color: 'from-emerald-500 to-teal-600',
    bgColor: 'bg-emerald-500/10',
    iconColor: 'text-emerald-600',
  },
  {
    title: 'Đang Hoạt Động',
    icon: CheckCircleIcon,
    color: 'from-teal-500 to-cyan-600',
    bgColor: 'bg-teal-500/10',
    iconColor: 'text-teal-600',
  },
  {
    title: 'Tạm Nghỉ',
    icon: XCircleIcon,
    color: 'from-rose-500 to-red-600',
    bgColor: 'bg-rose-500/10',
    iconColor: 'text-rose-600',
  },
  {
    title: 'Tăng Trưởng',
    icon: ChartBarIcon,
    color: 'from-violet-500 to-purple-600',
    bgColor: 'bg-violet-500/10',
    iconColor: 'text-violet-600',
  },
];

export default function AdminPage() {
  const [collapsed, setCollapsed] = useState(false);
  const { employees, isLoading } = useEmployee();

  const { statusCounts, departmentCounts, employeeCounts } = useMemo(() => {
    const list = employees ?? [];
    const status: Record<string, number> = {};
    const dept: Record<string, number> = {};
    list.forEach((emp: { status?: string; department?: string }) => {
      status[emp.status ?? ''] = (status[emp.status ?? ''] || 0) + 1;
      dept[emp.department ?? ''] = (dept[emp.department ?? ''] || 0) + 1;
    });
    return {
      statusCounts: status,
      departmentCounts: dept,
      employeeCounts: list.length,
    };
  }, [employees]);

  const activeCount = statusCounts['true'] || 0;
  const inactiveCount = statusCounts['false'] || 0;

  const getStatValue = (title: string) => {
    switch (title) {
      case 'Tổng Nhân Viên':
        return employeeCounts;
      case 'Đang Hoạt Động':
        return activeCount;
      case 'Tạm Nghỉ':
        return inactiveCount;
      case 'Tăng Trưởng':
        return '12%';
      default:
        return 0;
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <Loading />
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <AdminSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <div
        className={`flex flex-1 flex-col transition-all duration-300 ${
          collapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        <HeaderNavBar collapsed={collapsed} onToggleSidebar={() => setCollapsed(!collapsed)} />

        <main className="flex-1 overflow-y-auto bg-gray-50 pb-8 pt-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-8">
              <h1 className="bg-gradient-to-r from-emerald-700 to-teal-600 bg-clip-text text-2xl font-bold text-transparent md:text-3xl">
                Dashboard
              </h1>
              <p className="mt-1 text-gray-600">
                Tổng quan hệ thống quản lý nhân viên
              </p>
            </div>

            <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {statConfig.map((item) => (
                <Card
                  key={item.title}
                  className="overflow-hidden border-0 shadow-lg shadow-gray-200/50 transition-all hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-500">
                          {item.title}
                        </p>
                        <p className="mt-2 text-3xl font-bold text-gray-900">
                          {getStatValue(item.title)}
                        </p>
                      </div>
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.bgColor}`}
                      >
                        <item.icon className={`h-6 w-6 ${item.iconColor}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="overflow-hidden border-0 shadow-lg shadow-gray-200/50">
                <CardHeader className="border-b border-gray-100 bg-white">
                  <CardTitle>Phân Bố Theo Phòng Ban</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="max-h-64 space-y-3 overflow-y-auto pr-2">
                    {Object.entries(departmentCounts).map(([dept, count]) => (
                      <div
                        key={dept}
                        className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3"
                      >
                        <span className="font-medium text-gray-700">{dept}</span>
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                          {count}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="overflow-hidden border-0 shadow-lg shadow-gray-200/50">
                <CardHeader className="border-b border-gray-100 bg-white">
                  <CardTitle>Ngày nhân viên tham gia</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="max-h-64 space-y-3 overflow-y-auto pr-2">
                    {employees?.map((emp: { id: string; name: string; position: string; joinDate: string }) => (
                      <div
                        key={emp.id}
                        className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3"
                      >
                        <div>
                          <p className="font-medium text-gray-700">{emp.name}</p>
                          <p className="text-sm text-gray-500">{emp.position}</p>
                        </div>
                        <span className="text-sm text-gray-500">
                          {new Date(emp.joinDate).toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
