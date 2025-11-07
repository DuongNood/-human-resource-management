"use client";

import Link from "next/link";
import {
  DashboardOutlined,
  UserOutlined,
  CheckSquareOutlined,
  SettingOutlined,
} from "@ant-design/icons";

export default function AdminSidebar({
  collapsed,
  setCollapsed,
}: {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}) {
  const menuItems = [
    { key: "1", label: "Dashboard", href: "/admin", icon: <DashboardOutlined /> },
    { key: "2", label: "Nhân Viên", href: "/admin/employee", icon: <UserOutlined /> },
    { key: "3", label: "Chấm Công", href: "/admin/attendance", icon: <CheckSquareOutlined /> },
    { key: "5", label: "Cài Đặt", href: "/admin/settings", icon: <SettingOutlined /> },
  ];

  return (
    <div
      className={`bg-gray-800 text-white h-screen transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      } flex flex-col`}
    >
      <div
        className="flex items-center justify-center h-16 font-bold text-lg cursor-pointer"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? "QT" : "Quản Trị"}
      </div>

      <nav className="flex-1 mt-4">
        {menuItems.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className="flex items-center gap-3 py-3 px-4 hover:bg-gray-700 transition-colors"
          >
            <span className="text-xl">{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>
    </div>
  );
}
