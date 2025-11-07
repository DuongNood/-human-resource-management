"use client";

import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

export default function Loading() {
  const antIcon = <LoadingOutlined style={{ fontSize: 32, color: "#16a34a" }} spin />;

  return (
    <div className="flex items-center justify-center h-[60vh]">
      <div className="flex flex-col items-center gap-3">
        <Spin indicator={antIcon} />
        <p className="text-gray-600 text-sm font-medium">Đang tải dữ liệu...</p>
      </div>
    </div>
  );
}
