"use client";

import { useState } from "react";
import AdminSidebar from "@/components/Siderbar/app-sidebar";
import HeaderNavBar from "@/components/Siderbar/headerNavBar";
import Attendance from "@/app/(main)/admin/attendance/attendance";

export default function AdminPage() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <AdminSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Phần nội dung bên phải */}
      <div className="flex-1 bg-gray-100">
        {/* Header Navbar */}
        <HeaderNavBar onToggleSidebar={() => setCollapsed(!collapsed)} />

        {/* Nội dung chính */}
        <Attendance/>
      </div>
    </div>
  );
}
