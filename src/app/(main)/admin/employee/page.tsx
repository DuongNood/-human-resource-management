"use client";


import Employee from "@/app/(main)/admin/employee/employee";
import AdminSidebar from "@/components/Siderbar/app-sidebar";
import HeaderNavBar from "@/components/Siderbar/headerNavBar";
import { useState } from "react";

export default function AdminPage() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Sidebar cố định bên trái */}
      <AdminSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Phần bên phải gồm header + content */}
      <div
        className={`flex flex-col flex-1 transition-all duration-300 ${collapsed ? "ml-20" : "ml-64"
          }`}
      >
        {/* Header cố định trên cùng */}
        <HeaderNavBar collapsed={collapsed} onToggleSidebar={() => setCollapsed(!collapsed)} />

        {/* Content chỉ phần này cuộn được */}
        <main className="flex-1 overflow-y-auto bg-gray-50 pb-8 pt-20">
          <Employee />
        </main>
      </div>
    </div>
  );
}
