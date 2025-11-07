import {
  TeamOutlined,
  CheckCircleOutlined,
  StopOutlined,
  LineChartOutlined,
} from "@ant-design/icons";

export const stats = [
  {
    title: "Tổng Nhân Viên",
    color: "bg-blue-50 text-blue-600",
    icon: <TeamOutlined className="h-6 w-6 text-blue-600" />,
  },
  {
    title: "Đang Hoạt Động",
    color: "bg-green-50 text-green-600",
    icon: <CheckCircleOutlined className="h-6 w-6 text-green-600" />,
  },
  {
    title: "Tạm Nghỉ",
    color: "bg-red-50 text-red-600",
    icon: <StopOutlined className="h-6 w-6 text-red-600" />,
  },
  {
    title: "Tăng Trưởng",
    color: "bg-purple-50 text-purple-600",
    icon: <LineChartOutlined className="h-6 w-6 text-purple-600" />,
  },
];