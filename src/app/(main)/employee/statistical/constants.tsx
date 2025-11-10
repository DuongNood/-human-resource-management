import { HistoryOutlined,FallOutlined,CalendarOutlined,InfoCircleOutlined } from "@ant-design/icons";

export const statValues  = [
    {
      title: "Tổng Giờ Làm Việc",
      value: "28.92 Giờ",
      description: "Tổng số giờ đã làm việc",
      icon: <HistoryOutlined/> ,
      color: "text-blue-500",
    },
    {
      title: "Số Ngày Đi Làm",
      value: "2 Ngày",
      description: `Trên tổng số  ngày`,
      icon: <CalendarOutlined/>,
      color: "text-green-500",
    },
    {
      title: "Tỷ Lệ Đúng Giờ",
      value: "66.7%",
      description: "Tỷ lệ chấm công đúng giờ",
      icon: <FallOutlined/>,
      color: "text-purple-500",
    },
    {
      title: "Số Ngày Đi Trễ",
      value: "1 Ngày" ,
      description: "Số lần đi làm trễ",
      icon: <InfoCircleOutlined />,
      color: "text-orange-500",
    },
  ];