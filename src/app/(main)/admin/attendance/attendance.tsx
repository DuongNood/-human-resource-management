"use client"



import { DownloadOutlined, FilterOutlined } from "@ant-design/icons"
import { Card, CardHeader, CardContent, CardTitle } from "@/components/Common/Card/card";
import { Table, TableHeader, TableBody, TableFooter, TableRow } from "@/components/Common/Table/table";
import { stats, detailedTimesheet, departmentOptions } from "./constants";
import { useAttendance } from "./useAttendance";
import Loading from "@/components/Common/Loading/loading";
import { useState } from "react";
import Pagination from "@/components/Common/Pagination/Pagination";


export default function AdminPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const { attendances, isLoading, isError } = useAttendance();

  const attendanceCounts = attendances?.length || 0;
  const statusCounts = (attendances ?? []).reduce((acc: Record<string, number>, atd: any) => {
    acc[atd.status] = (acc[atd.status] || 0) + 1;
    return acc;
  }, {});
  const onTimeCount = statusCounts["Đúng giờ"] || 0;
  const lateCount = statusCounts["Đi trễ"] || 0;
  const absentCount = statusCounts["Vắng"] || 0;




  // phân trang
  const itemsPerPage = 10;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentAttendances = attendances ? attendances.slice(startIndex, startIndex + itemsPerPage) : [];

  // Card thống kê
  const department = stats.map((item) => {
    let value;
    switch (item.title) {
    case "Tổng Lượt chấm Công":
    value = attendanceCounts;
    break;
    case "Đúng giờ":
    value = onTimeCount;
    break;
    case "Đi trễ":
    value = lateCount;
    break;
    case "Vắng":
    value = absentCount;
    break;
    default:
      value = 0;
  }

  return (
    < Card key={item.title} title={item.title} className="shadow-card hover:shadow-card-hover transition-shadow" >
      <div className="p-6 flex flex-row items-center justify-between pb-2">
        <div className="text-sm font-medium text-muted-foreground">
          {item.title}
        </div>
      </div>
      <div className="p-6 ">
        <div className={`text-3xl font-bold ${item.color}`}>{value}</div>
      </div>
    </ Card>
  );
});

if (isLoading) {
  return <Loading />;
}


return (
  <main className="p-6 space-y-8">
    <div className="gap-6 flex justify-between ">
      <div className="rounded-lg">
        <h2 className="text-2xl font-bold mb-2">Quản lý chấm công</h2>
        <p className="text-gray-600">Theo dõi giờ làm việc của nhân viên</p>
      </div>
      <a href="" className="flex gap-1  bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all items-center px-4">
        <DownloadOutlined className="h-6 w-6 text-black-600" />
        <div>
          Xuất báo cáo
        </div>
      </a>
    </div>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {department}
    </div>
    <Card>
      <CardContent>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <FilterOutlined className="text-gray-600" />
            <span className="font-medium">Lọc:</span>
          </div>

          {/* Select 1 - Phòng ban */}
          <select
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {departmentOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
            <option value="">Tất cả phòng ban</option>
          </select>

          {/* Select 2 - Trạng thái */}
          <select
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {departmentOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.value}
              </option>
            ))}
            <option value="">Tất cả trạng thái</option>

          </select>
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardContent>
        <CardHeader className="font-bold">
          Bảng chấm chi tiết
        </CardHeader>
        <Table>
          <TableHeader>
            <TableRow>
              {detailedTimesheet.map((header) => (
                <th key={header.key} className="text-left p-4 font-bold">
                  {header.title}
                </th>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentAttendances.map((atd:any) => (
              <TableRow key={atd.employee}>
                <td className="p-4">{atd.employee}</td>
                <td className="p-4">{atd.date}</td>
                <td className="p-4">{atd.checkIn || "-"}</td>
                <td className="p-4">{atd.checkOut || "-"}</td>
                <td className="p-4">{atd.workingHours}</td>
                <td className="p-4">{atd.status}</td>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Pagination
          currentPage={currentPage}
          totalItems={attendances ? attendances.length : 0}
          itemsPerPage={itemsPerPage}
          onPageChange={(page) => {
            setCurrentPage(page);
          }}
        />
      </CardContent>
    </Card>
  </main>
);
}
