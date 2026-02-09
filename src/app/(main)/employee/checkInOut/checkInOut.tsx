'use client';

import {
  CalendarDaysIcon,
  ClockIcon,
  PhotoIcon,
  ExclamationTriangleIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline';
import { CheckIcon } from '@heroicons/react/24/solid';
import { useEffect, useState } from 'react';

import { Card, CardContent } from '@/components/Common/Card/card';
import { Input } from '@/components/Common/Input/input';
import { mockTimesheet } from '@/components/__mocks__/employeeData';

export default function CheckInOut() {
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [preview, setPreview] = useState<string | null>(null);
  const employeeId = 1;

  useEffect(() => {
    const upDateTime = () => {
      const now = new Date();
      const time = now.toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      const date = now.toLocaleDateString('vi-VN', {
        weekday: 'long',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      });
      setCurrentTime(time);
      setCurrentDate(date);
    };
    upDateTime();
    const timer = setInterval(upDateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const totalWorkHours = mockTimesheet
    .filter((item) => item.employeeId === employeeId)
    .reduce((sum, item) => sum + item.workingHours, 0);

  const totalWorkDate = mockTimesheet.filter(
    (item) => item.employeeId === employeeId && item.checkIn && item.checkOut
  ).length;

  const totalLate = mockTimesheet.filter(
    (item) => item.employeeId === employeeId && item.status === 'Đi muộn'
  ).length;

  const statCards = [
    {
      title: 'Tổng Giờ Làm Tháng Này',
      value: `${totalWorkHours.toFixed(1)}h`,
      icon: ClockIcon,
      color: 'from-teal-500 to-cyan-600',
      bgColor: 'bg-teal-500/10',
    },
    {
      title: 'Ngày đi làm',
      value: totalWorkDate,
      icon: CalendarDaysIcon,
      color: 'from-emerald-500 to-teal-600',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Ngày đi trễ',
      value: totalLate,
      icon: ExclamationTriangleIcon,
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-500/10',
    },
  ];

  return (
    <main className="space-y-8 p-6">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 shadow-lg shadow-teal-500/25">
            <UserCircleIcon className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Xin chào, Nguyễn Văn An
            </h1>
            <p className="text-gray-600">
              Giám Đốc Công Nghệ - Công Nghệ
            </p>
          </div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-teal-600">{currentTime}</div>
          <div className="text-sm text-gray-500">{currentDate}</div>
        </div>
      </div>

      <Card className="overflow-hidden border-0 shadow-lg shadow-gray-200/50">
        <CardContent className="flex flex-col items-center justify-center gap-6 p-8">
          <h2 className="text-xl font-bold text-gray-900">
            Chưa check-in hôm nay
          </h2>
          <form className="flex w-full max-w-sm flex-col gap-4">
            <label className="font-medium text-gray-700">
              Chụp ảnh Check-in
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-3">
              <PhotoIcon className="h-5 w-5 text-gray-400" />
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="flex-1 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-teal-50 file:px-4 file:py-2 file:font-medium file:text-teal-700 file:hover:bg-teal-100"
              />
            </div>
            {preview && (
              <div className="overflow-hidden rounded-xl border border-gray-200">
                <img
                  src={preview}
                  alt="Preview"
                  className="h-40 w-full object-cover"
                />
              </div>
            )}
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-600 px-6 py-3 font-semibold text-white shadow-lg shadow-teal-500/25 transition-all hover:shadow-teal-500/40"
            >
              <CheckIcon className="h-5 w-5" />
              Check-in
            </button>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-6 sm:grid-cols-3">
        {statCards.map((item) => (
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
                  <p className="mt-2 text-3xl font-bold text-gray-900">
                    {item.value}
                  </p>
                </div>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.bgColor}`}
                >
                  <item.icon className="h-6 w-6 text-teal-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
