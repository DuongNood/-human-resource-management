import { UserAddOutlined, MailOutlined, PhoneOutlined, CalendarOutlined, SolutionOutlined, ApartmentOutlined, UserOutlined } from "@ant-design/icons";

export const formUser = [
  {
    label: "Họ và tên*",
    name: "name",
    type: "text",
    icon: <UserAddOutlined />
  },
  {
    label: "Email*",
    name: "email",
    type: "text",
    icon: <MailOutlined />
  },
  {
    label: "Số điện thoại*",
    name: "phone",
    type: "number",
    icon: <PhoneOutlined />
  },
  {
    label: "Ngày tham gia*",
    name: "joinDate",
    type: "Date",
    icon: <CalendarOutlined />
  }
]


export const formPosition = [
  {
    label: "Chức vụ*",
    name: "position",
    options: ["Nhân viên", "Trưởng phòng", "Giám đốc", "Thực tập sinh"],
    icon:<SolutionOutlined />
  },
  {
    label: "Phòng ban*",
    name: "department",
    options: ["Kinh doanh", "Kỹ thuật", "Nhân sự", "Marketing"],
    icon:<ApartmentOutlined />
  },
  {
    label: "Trạng thái*",
    name: "status",
    options: ["true", "false"],
    icon:<UserOutlined />
  },
];

