"use client";

import { useState } from "react";
import AdminSidebar from "@/components/Siderbar/app-sidebar";
import HeaderNavBar from "@/components/Siderbar/headerNavBar";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/Common/Card/card";
import { stats } from "./constant";
import { mockEmployees, departments } from "@/components/__mocks__/employeeData";
import { useEmployee } from "./employee/useEmployee";
import Loading from "@/components/Common/Loading/loading";

export default function AdminPage() {
  const [collapsed, setCollapsed] = useState(false);
  const { employees, isError, isLoading, mutate } = useEmployee();

  const statusCounts = (employees ?? []).reduce((acc: Record<string, number>, emp: any) => {
    acc[emp.status] = (acc[emp.status] || 0) + 1;
    return acc;
  }, {});
  const employeeCounts = employees?.length || 0;
  const activeCount = statusCounts["true"] || 0;
  const inactiveCount = statusCounts["false"] || 0;

  const departmentCounts = (employees ?? []).reduce((acc: Record<string, number>, emp: any) => {
    acc[emp.department] = (acc[emp.department] || 0) + 1;
    return acc;
  }, {});

  if (isLoading) {
    return <Loading />;
  }
  const renderStatsCards = stats.map((item) => {
    let value;

    switch (item.title) {
      case "Tổng Nhân Viên":
        value = employeeCounts;
        break;
      case "Đang Hoạt Động":
        value = activeCount;
        break;
      case "Tạm Nghỉ":
        value = inactiveCount;
        break;
      case "Tăng Trưởng":
        value = "12%";
        break;
      default:
        value = 0;
    }

    return (
      <Card
        key={item.title}
        className="shadow-card hover:shadow-card-hover transition-shadow"
      >
        <div className="p-6 flex flex-row items-center justify-between pb-2">
          <div className="text-sm font-medium text-muted-foreground">
            {item.title}
          </div>
          <div className={`p-2 rounded-lg ${item.color} bg-primary/10`}>
            {item.icon}
          </div>
        </div>
        <div className="p-6">
          <div className="text-3xl font-bold">{value}</div>
        </div>
      </Card>
    );
  });


  // const totalEmployees = mockEmployees.length;
  if (isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <div className="h-screen flex overflow-hidden">
      {/* Sidebar */}
      <AdminSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Nội dung bên phải */}
      <div
        className={`flex flex-col flex-1 transition-all duration-300 ${collapsed ? "ml-20" : "ml-64"
          }`}
      >
        {/* Header */}
        <HeaderNavBar onToggleSidebar={() => setCollapsed(!collapsed)} />

        {/* Nội dung chính */}
        <main className="flex-1 overflow-y-auto mt-16 p-4 bg-gray-100">
          <main className="p-6 space-y-8">
            <div className="rounded-lg">
              <h2 className="text-2xl font-bold mb-2">Dashboard</h2>
              <p className="text-gray-600">Tổng quan hệ thống quản lý nhân viên</p>
            </div>

            {/* Thống kê nhanh */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {renderStatsCards}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {/* Tổng số nhân viên theo phòng ban */}
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Phân Bố Theo Phòng Ban</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                    {Object.entries(departmentCounts).map(([dept, count]) => (
                      <div key={dept} className="flex items-center justify-between">
                        <span className="text-sm font-medium">{dept}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold w-8 text-right">{count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Ngày nhân viên tham gia</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                    {employees?.map((emp: any) => (
                      <div key={emp.id} className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">{emp.name}</p>
                          <p className="text-xs text-muted-foreground">{emp.position}</p>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(emp.joinDate).toLocaleDateString("vi-VN")}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </main>
      </div>
    </div>

  );
}
