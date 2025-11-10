"use client";


import CreateEmployee from "@/app/(main)/admin/createEmployee/createEmployee";
import AdminSidebar from "@/components/Siderbar/app-sidebar";
import HeaderNavBar from "@/components/Siderbar/headerNavBar";
import { useState } from "react";

export default function AdminPage() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="h-screen flex overflow-hidden">
      {/* Sidebar cố định bên trái */}
      <AdminSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Phần bên phải gồm header + content */}
      <div
        className={`flex flex-col flex-1 transition-all duration-300 ${collapsed ? "ml-20" : "ml-64"
          }`}
      >
        {/* Header cố định trên cùng */}
        <HeaderNavBar onToggleSidebar={() => setCollapsed(!collapsed)} />

        {/* Content chỉ phần này cuộn được */}
        <main className="flex-1 overflow-y-auto mt-16 p-4 bg-gray-100">
          <CreateEmployee />
        </main>
      </div>
    </div>
  );
}