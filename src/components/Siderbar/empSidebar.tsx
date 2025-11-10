"use client";

import Link from "next/link";
import {
  ScheduleOutlined,
  UserOutlined,
  HistoryOutlined,
  LineChartOutlined,
} from "@ant-design/icons";

const AdminSidebar = ({
  collapsed,
  setCollapsed,
}: {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}) => {
  const menuItems = [
    { key: "1", label: "Check-in/Check-out", href: "/employee", icon: <ScheduleOutlined /> },
    { key: "2", label: "Lịch sử chấm công", href: "/employee/history", icon: <HistoryOutlined /> },
    { key: "3", label: "Thống kê công việc", href: "/employee/statistical", icon: <LineChartOutlined /> },
    { key: "5", label: "Thông tin cá nhân", href: "/employee/information", icon: <UserOutlined />},
  ];

  return (
    <div
      className={`fixed top-0 left-0 bg-gray-800 text-white h-screen transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      } flex flex-col`}
    >
      <div
        className="flex items-center justify-center h-16 font-bold text-lg cursor-pointer"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? "NV" : "Nhân Viên"}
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

export default AdminSidebar;
