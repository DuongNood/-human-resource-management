import type { Employee } from "@/components/__mocks__/employeeData";
import { MailOutlined, PhoneOutlined, CalendarOutlined,SolutionOutlined,ApartmentOutlined } from "@ant-design/icons";

export const stats =(employee:Employee) => [
  {
    label: "Email",
    icon: <MailOutlined/>,
    value:employee.email, 
  },
  {
    label: "Số điện thoại",
    icon:<PhoneOutlined/>,
    value:employee.phone, 
  },
  {
    label: "Vị trí",
    icon:<SolutionOutlined/>,
    value:employee.position, 
  },
  {
    label: "Phòng ban",
    icon:<ApartmentOutlined />,
    value:employee.department, 
  },
  {
    label: "Ngày vào làm",
    icon:<CalendarOutlined/>,
    value:employee.joinDate, 
  },


]