'use client';

import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/solid';
import { Card, CardContent, CardHeader } from '@/components/Common/Card/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/Common/Tabs/Tabs';
import { mockAttendance } from '@/components/__mocks__/employeeData';

export default function History() {
  return (
    <main className="space-y-8 p-6">
      <div>
        <h1 className="bg-gradient-to-r from-teal-700 to-cyan-600 bg-clip-text text-2xl font-bold text-transparent">
          Lịch sử chấm công
        </h1>
        <p className="mt-1 text-gray-600">
          Xem lại lịch sử chấm công của bạn
        </p>
      </div>

      <Card className="overflow-hidden border-0 shadow-lg shadow-gray-200/50">
        <CardContent className="p-6">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-gray-900">
              Bộ lọc thời gian
            </h2>
            <p className="text-sm text-gray-500">
              Chọn khoảng thời gian để xem lịch sử
            </p>
          </div>
          <Tabs defaultValue="day">
            <TabsList className="grid w-full grid-cols-3 rounded-xl bg-gray-100 p-1">
              <TabsTrigger
                value="day"
                className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                Ngày
              </TabsTrigger>
              <TabsTrigger
                value="week"
                className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                Tuần
              </TabsTrigger>
              <TabsTrigger
                value="month"
                className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                Tháng
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="overflow-hidden border-0 shadow-lg shadow-gray-200/50">
        <CardHeader className="border-b border-gray-100 bg-white">
          <h2 className="text-lg font-bold">Danh sách chấm công</h2>
          <p className="text-sm text-gray-500">
            Hiển thị {mockAttendance.length} bài ghi
          </p>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {mockAttendance.map((att) => {
              const isOnTime = att.status === 'true';
              const isAbsent = att.status === 'absent';
              const checkInStr = att.checkIn
                ? new Date(att.checkIn).toLocaleTimeString('vi-VN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : '-';
              const checkOutStr = att.checkOut
                ? new Date(att.checkOut).toLocaleTimeString('vi-VN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : '-';
              return (
                <div
                  key={att.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-gray-50/50 p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="font-semibold text-gray-900">{att.date}</div>
                    <div className="text-sm text-gray-500">
                      Check-in: {checkInStr} - Check-out: {checkOutStr}
                    </div>
                    <div className="font-medium">
                      Giờ làm việc: {att.workHours ?? '-'} Giờ
                    </div>
                  </div>
                  <div
                    className={`flex items-center gap-2 rounded-xl px-4 py-2 ${
                      isOnTime
                        ? 'bg-emerald-100 text-emerald-700'
                        : isAbsent
                          ? 'bg-gray-200 text-gray-700'
                          : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {isOnTime ? (
                      <CheckCircleIcon className="h-5 w-5" />
                    ) : (
                      <XCircleIcon className="h-5 w-5" />
                    )}
                    <span className="font-medium">
                      {isOnTime
                        ? 'Đúng giờ'
                        : isAbsent
                          ? 'Vắng'
                          : 'Trễ'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
