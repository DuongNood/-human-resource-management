'use client';

import {
  ArrowDownTrayIcon,
  CheckCircleIcon,
  ClockIcon,
  FunnelIcon,
  UserGroupIcon,
  XCircleIcon,
} from '@heroicons/react/24/outline';
import { useState } from 'react';

import { Card, CardContent, CardHeader } from '@/components/Common/Card/card';
import Loading from '@/components/Common/Loading/loading';
import Pagination from '@/components/Common/Pagination/Pagination';
import {
  Table,
  TableBody,
  TableHeader,
  TableRow,
} from '@/components/Common/Table/table';
import { detailedTimesheet, departmentOptions } from './constants';
import { useAttendance } from './useAttendance';

const statConfig = [
  {
    title: 'Tổng Lượt chấm công',
    icon: UserGroupIcon,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-500/10',
  },
  {
    title: 'Đúng giờ',
    icon: CheckCircleIcon,
    color: 'text-teal-600',
    bgColor: 'bg-teal-500/10',
  },
  {
    title: 'Đi trễ',
    icon: ClockIcon,
    color: 'text-amber-600',
    bgColor: 'bg-amber-500/10',
  },
  {
    title: 'Vắng',
    icon: XCircleIcon,
    color: 'text-rose-600',
    bgColor: 'bg-rose-500/10',
  },
];

export default function AttendancePage() {
  const [currentPage, setCurrentPage] = useState(1);
  const { attendances, isLoading, isError } = useAttendance();

  const attendanceCounts = attendances?.length || 0;
  const statusCounts = (attendances ?? []).reduce(
    (acc: Record<string, number>, atd: { status?: string }) => {
      acc[atd.status ?? ''] = (acc[atd.status ?? ''] || 0) + 1;
      return acc;
    },
    {}
  );
  const onTimeCount = statusCounts['Đúng giờ'] || 0;
  const lateCount = statusCounts['Đi trễ'] || 0;
  const absentCount = statusCounts['Vắng'] || 0;

  const getStatValue = (title: string) => {
    switch (title) {
      case 'Tổng Lượt chấm công':
        return attendanceCounts;
      case 'Đúng giờ':
        return onTimeCount;
      case 'Đi trễ':
        return lateCount;
      case 'Vắng':
        return absentCount;
      default:
        return 0;
    }
  };

  const itemsPerPage = 10;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentAttendances = attendances
    ? attendances.slice(startIndex, startIndex + itemsPerPage)
    : [];

  if (isLoading) {
    return <Loading />;
  }

  return (
    <main className="space-y-8 p-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="bg-gradient-to-r from-emerald-700 to-teal-600 bg-clip-text text-2xl font-bold text-transparent">
            Quản lý chấm công
          </h1>
          <p className="mt-1 text-gray-600">
            Theo dõi giờ làm việc của nhân viên
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-2.5 font-medium text-gray-700 shadow-sm transition-all hover:bg-gray-50"
        >
          <ArrowDownTrayIcon className="h-5 w-5" />
          Xuất báo cáo
        </button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statConfig.map((item) => (
          <Card
            key={item.title}
            className="overflow-hidden border-0 shadow-lg shadow-gray-200/50"
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {item.title}
                  </p>
                  <p className={`mt-2 text-3xl font-bold ${item.color}`}>
                    {getStatValue(item.title)}
                  </p>
                </div>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.bgColor}`}
                >
                  <item.icon className={`h-6 w-6 ${item.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden border-0 shadow-lg shadow-gray-200/50">
        <CardContent className="p-6">
          <div className="mb-6 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-gray-600">
              <FunnelIcon className="h-5 w-5" />
              <span className="font-medium">Lọc:</span>
            </div>
            <select className="rounded-xl border border-gray-300 px-4 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20">
              {departmentOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <select className="rounded-xl border border-gray-300 px-4 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20">
              <option value="">Tất cả trạng thái</option>
              <option value="Đúng giờ">Đúng giờ</option>
              <option value="Đi trễ">Đi trễ</option>
              <option value="Vắng">Vắng</option>
            </select>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <Table>
              <TableHeader>
                <TableRow className="border-b bg-gray-50">
                  {detailedTimesheet.map((header) => (
                    <th
                      key={header.key}
                      className="px-4 py-4 text-left text-sm font-semibold text-gray-700"
                    >
                      {header.title}
                    </th>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentAttendances.map((atd: {
                  employee: string;
                  date: string;
                  checkIn?: string;
                  checkOut?: string;
                  workingHours: string;
                  status: string;
                }) => (
                  <TableRow
                    key={`${atd.employee}-${atd.date}`}
                    className="transition-colors hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 font-medium">{atd.employee}</td>
                    <td className="px-4 py-3">{atd.date}</td>
                    <td className="px-4 py-3">{atd.checkIn || '-'}</td>
                    <td className="px-4 py-3">{atd.checkOut || '-'}</td>
                    <td className="px-4 py-3">{atd.workingHours}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                          atd.status === 'Đúng giờ'
                            ? 'bg-emerald-100 text-emerald-700'
                            : atd.status === 'Đi trễ'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {atd.status}
                      </span>
                    </td>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <Pagination
            currentPage={currentPage}
            totalItems={attendances?.length ?? 0}
            itemsPerPage={itemsPerPage}
            onPageChange={setCurrentPage}
          />
        </CardContent>
      </Card>
    </main>
  );
}
