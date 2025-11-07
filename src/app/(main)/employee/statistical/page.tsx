"use client";

import Statistical from "./statistical";
import EmpSideBar from "@/components/Siderbar/empSidebar";
import HeaderNavBar from "@/components/Siderbar/headerNavBar";
import { useState } from "react";

export default function AdminPage() {
  const [collapsed, setCollapsed] = useState(false);
  return(
    <div className="flex min-h-screen">
          {/* Sidebar */}
          <EmpSideBar collapsed={collapsed} setCollapsed={setCollapsed} />
    
          {/* Phần nội dung bên phải */}
          <div className="flex-1 bg-gray-100">
            {/* Header Navbar */}
            <HeaderNavBar onToggleSidebar={() => setCollapsed(!collapsed)} />
    
            {/* Nội dung chính */}
             <Statistical />
          </div>
    </div>
  )
}
