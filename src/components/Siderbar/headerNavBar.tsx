"use client";

import { MenuOutlined, LogoutOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";

export default function AdminHeader({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  const router = useRouter();
  const handleLogout = () => {
    localStorage.removeItem("userRole");
    window.location.href = "/"; // điều hướng về trang chủ
  };

  return (
    <header className=" flex items-center justify-between bg-white border-b h-16 px-6 shadow-sm">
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
