"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleRoleSelect = (role: "admin" | "employee") => {
    setIsLoading(true);
    setTimeout(() => {
      alert(`Đăng nhập với vai trò: ${role}`);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Hệ thống Quản lý Nhân viên
          </h1>
          <p className="text-gray-500">Chọn vai trò để đăng nhập</p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Quản trị viên */}
          <div
            className="border-2 border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-primary/50 transition-all cursor-pointer"
            onClick={() => router.push("/admin")}
          >
            <div className="text-center mb-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-primary font-bold text-xl">A</span>
              </div>
              <h2 className="text-2xl font-bold">Quản trị viên</h2>
              <p className="text-gray-500">Quản lý nhân viên và chấm công</p>
            </div>

            <ul className="space-y-2 text-sm text-gray-500 mb-4">
              <li>• Quản lý danh sách nhân viên</li>
              <li>• Xem báo cáo chấm công</li>
              <li>• Quản lý phòng ban</li>
              <li>• Cấu hình hệ thống</li>
            </ul>

            <button
              className="w-full bg-primary text-white py-2 rounded hover:bg-primary/90 disabled:opacity-50"
              disabled={isLoading}
            >
              Đăng nhập với vai trò Quản trị
            </button>
          </div>

          {/* Nhân viên */}
          <div
            className="border-2 border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-secondary/50 transition-all cursor-pointer"
            onClick={() => router.push("/employee")}
          >
            <div className="text-center mb-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-secondary font-bold text-xl">N</span>
              </div>
              <h2 className="text-2xl font-bold">Nhân viên</h2>
              <p className="text-gray-500">Chấm công và xem thông tin cá nhân</p>
            </div>

            <ul className="space-y-2 text-sm text-gray-500 mb-4">
              <li>• Check-in / Check-out</li>
              <li>• Xem lịch sử chấm công</li>
              <li>• Xem thống kê công việc</li>
              <li>• Cập nhật thông tin cá nhân</li>
            </ul>

            <button
              className="w-full bg-primary text-white py-2 rounded hover:bg-primary/90 disabled:opacity-50"
              disabled={isLoading}
            >
              Đăng nhập với vai trò Nhân viên
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
