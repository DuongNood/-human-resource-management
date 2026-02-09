'use client';

import {
  CalendarDaysIcon,
  ChartBarIcon,
  ClockIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline';
import { Card, CardContent } from '@/components/Common/Card/card';
import { statValues } from './constants';

export default function Statistical() {
  const iconMap: Record<string, typeof ClockIcon> = {
    'Tổng Giờ Làm Việc': ClockIcon,
    'Số Ngày Đi Làm': CalendarDaysIcon,
    'Tỷ Lệ Đúng Giờ': ChartBarIcon,
    'Số Ngày Đi Trễ': UserCircleIcon,
  };

  return (
    <main className="space-y-8 p-6">
      <div>
        <h1 className="bg-gradient-to-r from-teal-700 to-cyan-600 bg-clip-text text-2xl font-bold text-transparent">
          Thống kê công việc
        </h1>
        <p className="mt-1 text-gray-600">
          Xem tổng quan về hiệu suất làm việc của bạn
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statValues.map((stats) => {
          const Icon = iconMap[stats.title] ?? ChartBarIcon;
          return (
            <Card
              key={stats.title}
              className="overflow-hidden border-0 shadow-lg shadow-gray-200/50"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {stats.title}
                    </p>
                    <p className="mt-2 text-2xl font-bold text-gray-900">
                      {stats.value}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {stats.description}
                    </p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10">
                    <Icon className="h-6 w-6 text-teal-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="overflow-hidden border-0 shadow-lg shadow-gray-200/50">
        <CardContent className="p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              Thống kê công việc
            </h2>
            <p className="text-sm text-gray-500">
              Xem tổng quan về hiệu suất làm việc của bạn
            </p>
          </div>
          <div>
            <p className="text-3xl font-bold text-teal-600">9.64 giờ</p>
            <p className="text-sm text-gray-500">
              Dựa trên 3 ngày làm việc
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden border-0 shadow-lg shadow-gray-200/50">
        <CardContent className="p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              Thống kê theo tháng
            </h2>
            <p className="text-sm text-gray-500">
              Chi tiết số giờ và số ngày làm việc theo từng tháng
            </p>
          </div>
          <Card className="border border-gray-200 bg-gray-50/50">
            <CardContent className="flex justify-between p-6">
              <div>
                <h3 className="font-bold text-gray-900">
                  Tháng 1 năm 2025
                </h3>
                <p className="text-sm text-gray-500">3 ngày làm việc</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-teal-600">28.92 giờ</p>
                <p className="text-sm text-gray-500">TB: 9.64 giờ/ngày</p>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </main>
  );
}
