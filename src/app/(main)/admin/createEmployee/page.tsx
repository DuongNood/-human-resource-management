'use client';

import dynamic from 'next/dynamic';

const CreateEmployee = dynamic(
  () => import('@/app/(main)/admin/createEmployee/createEmployee'),
  { ssr: false }
);
import AdminSidebar from "@/components/Siderbar/app-sidebar";
import HeaderNavBar from "@/components/Siderbar/headerNavBar";
import { useState } from "react";

export default function AdminPage() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <AdminSidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div
        className={`flex flex-1 flex-col transition-all duration-300 ${
          collapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        <HeaderNavBar collapsed={collapsed} onToggleSidebar={() => setCollapsed(!collapsed)} />
        <main className="flex-1 overflow-y-auto bg-gray-50 pb-8 pt-20">
          <CreateEmployee />
        </main>
      </div>
    </div>
  );
}