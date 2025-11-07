"use client";


import EditEmployee from "@/app/(main)/admin/editEmployee/[id]/editEmployee";
import AdminSidebar from "@/components/Siderbar/app-sidebar";
import HeaderNavBar from "@/components/Siderbar/headerNavBar";
import { useState } from "react";

export default function AdminPage() {
  const [collapsed, setCollapsed] = useState(false);
  return(
    <div className="flex min-h-screen">
          {/* Sidebar */}
          <AdminSidebar collapsed={collapsed} setCollapsed={setCollapsed} />
    
          {/* Phần nội dung bên phải */}
          <div className="flex-1 bg-gray-100">
            {/* Header Navbar */}
            <HeaderNavBar onToggleSidebar={() => setCollapsed(!collapsed)} />
    
            {/* Nội dung chính */}
             <EditEmployee />
          </div>
    </div>
  )
}