"use client";

import { MenuOutlined, LogoutOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";

export default function AdminHeader({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  const router = useRouter();
  const handleLogout = () => {
    localStorage.removeItem("userRole");
    window.location.href = "/"; 
  };

  return (
    <header className="fixed top-0 right-0 left-0 h-16 bg-white shadow flex items-center justify-between px-6 z-50">
      {/* Nút thu gọn sidebar */}
      <button
        onClick={onToggleSidebar}
        className="text-gray-700 hover:text-blue-500 transition-colors"
      >
        <MenuOutlined className="text-xl" />
      </button>
      {/* Nút đăng xuất */}
      <button
        onClick={() => router.push('/')}
        className="flex items-center gap-2 text-gray-700 hover:text-red-500 transition-colors"
      >
        <LogoutOutlined className="text-lg" />
        <span className="hidden sm:inline">Đăng xuất</span>
      </button>
    </header>
  );
}
