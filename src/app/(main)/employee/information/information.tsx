'use client';

import {
  BuildingOffice2Icon,
  CalendarDaysIcon,
  EnvelopeIcon,
  PhoneIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/Common/Card/card';
import { mockEmployees } from '@/components/__mocks__/employeeData';

export default function Information() {
  const id = '1';
  const emp = mockEmployees.find((e) => e.id === id);

  if (!emp) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center text-rose-700">
        Không tìm thấy thông tin nhân viên
      </div>
    );
  }

  const infoItems = [
    { label: 'Email', value: emp.email, icon: EnvelopeIcon },
    { label: 'Số điện thoại', value: emp.phone, icon: PhoneIcon },
    { label: 'Vị trí', value: emp.position, icon: UserCircleIcon },
    { label: 'Phòng ban', value: emp.department, icon: BuildingOffice2Icon },
    { label: 'Ngày vào làm', value: emp.joinDate, icon: CalendarDaysIcon },
  ];

  return (
    <main className="space-y-8 p-6">
      <div>
        <h1 className="bg-gradient-to-r from-teal-700 to-cyan-600 bg-clip-text text-2xl font-bold text-transparent">
          Thông tin cá nhân
        </h1>
        <p className="mt-1 text-gray-600">
          Xem và quản lý thông tin cá nhân của bạn
        </p>
      </div>

      <Card className="overflow-hidden border-0 shadow-lg shadow-gray-200/50">
        <CardHeader className="border-b border-gray-100 bg-gradient-to-br from-teal-50/50 to-cyan-50/50">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="flex h-32 w-32 overflow-hidden rounded-2xl border-4 border-white shadow-xl">
              <img
                className="h-full w-full object-cover"
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%230d9488' width='100' height='100'/%3E%3Ctext x='50' y='55' font-size='40' fill='white' text-anchor='middle' dominant-baseline='middle'%3EN%3C/text%3E%3C/svg%3E"
                alt="Avatar"
              />
            </div>
            <div>
              <CardTitle className="text-2xl">{emp.name}</CardTitle>
              <CardDescription className="mt-2 text-base">
                {emp.position}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card className="overflow-hidden border-0 shadow-lg shadow-gray-200/50">
        <CardHeader className="border-b border-gray-100">
          <h2 className="text-xl font-bold">Thông tin chi tiết</h2>
          <p className="text-sm text-gray-500">
            Thông tin liên hệ và công việc
          </p>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-3">
            {infoItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 rounded-xl border border-gray-100 bg-gray-50/50 p-4 transition-colors hover:bg-teal-50/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10">
                  <item.icon className="h-6 w-6 text-teal-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">
                    {item.label}
                  </p>
                  <p className="text-base font-semibold text-gray-900">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden border-0 shadow-lg shadow-gray-200/50">
        <CardHeader className="border-b border-gray-100">
          <h2 className="text-xl font-bold">Thông tin bổ sung</h2>
          <p className="text-sm text-gray-500">
            Các thông tin khác về tài khoản
          </p>
        </CardHeader>
        <CardContent className="flex justify-between p-6">
          <div className="space-y-2">
            <p className="text-sm text-gray-500">Mã nhân viên</p>
            <p className="text-sm text-gray-500">Thời gian làm việc</p>
          </div>
          <div className="space-y-2 text-right">
            <p className="font-bold text-gray-900">#{emp.id}</p>
            <p className="font-bold text-gray-900">5 năm</p>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
