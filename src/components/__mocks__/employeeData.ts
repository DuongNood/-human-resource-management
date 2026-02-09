/** Các giá trị phải khớp với EmployeeValidation và form constants */
export const DEPARTMENTS = [
  'Kinh doanh',
  'Kỹ thuật',
  'Nhân sự',
  'Marketing',
] as const;

export const POSITIONS = [
  'Nhân viên',
  'Trưởng phòng',
  'Giám đốc',
  'Thực tập sinh',
] as const;

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  department: string;
  joinDate: string;
  /** "true" = hoạt động, "false" = tạm nghỉ - khớp với API & form */
  status: 'true' | 'false';
  avatar?: string;
}

export const mockEmployees: Employee[] = [
  {
    id: '1',
    name: 'Nguyễn Văn An',
    email: 'an.nguyen@company.com',
    phone: '0901234567',
    position: 'Giám đốc',
    department: 'Kỹ thuật',
    joinDate: '2020-01-15',
    status: 'true',
  },
  {
    id: '2',
    name: 'Trần Thị Bình',
    email: 'binh.tran@company.com',
    phone: '0912345678',
    position: 'Trưởng phòng',
    department: 'Nhân sự',
    joinDate: '2020-03-20',
    status: 'true',
  },
  {
    id: '3',
    name: 'Lê Văn Cường',
    email: 'cuong.le@company.com',
    phone: '0923456789',
    position: 'Nhân viên',
    department: 'Kỹ thuật',
    joinDate: '2021-06-10',
    status: 'true',
  },
  {
    id: '4',
    name: 'Phạm Thị Dung',
    email: 'dung.pham@company.com',
    phone: '0934567890',
    position: 'Nhân viên',
    department: 'Marketing',
    joinDate: '2021-09-05',
    status: 'true',
  },
  {
    id: '5',
    name: 'Hoàng Văn Em',
    email: 'em.hoang@company.com',
    phone: '0945678901',
    position: 'Trưởng phòng',
    department: 'Marketing',
    joinDate: '2022-02-14',
    status: 'true',
  },
  {
    id: '6',
    name: 'Đỗ Thị Phương',
    email: 'phuong.do@company.com',
    phone: '0956789012',
    position: 'Nhân viên',
    department: 'Kinh doanh',
    joinDate: '2022-05-20',
    status: 'true',
  },
  {
    id: '7',
    name: 'Ngô Quang Huy',
    email: 'huy.ngo@company.com',
    phone: '0971234567',
    position: 'Nhân viên',
    department: 'Kinh doanh',
    joinDate: '2023-01-05',
    status: 'true',
  },
  {
    id: '8',
    name: 'Bùi Thu Trang',
    email: 'trang.bui@company.com',
    phone: '0982345678',
    position: 'Nhân viên',
    department: 'Nhân sự',
    joinDate: '2023-03-22',
    status: 'false',
  },
  {
    id: '9',
    name: 'Phan Minh Đức',
    email: 'duc.phan@company.com',
    phone: '0993456789',
    position: 'Nhân viên',
    department: 'Kỹ thuật',
    joinDate: '2023-06-15',
    status: 'true',
  },
  {
    id: '10',
    name: 'Lưu Hồng Nhung',
    email: 'nhung.luu@company.com',
    phone: '0909876543',
    position: 'Nhân viên',
    department: 'Marketing',
    joinDate: '2023-07-01',
    status: 'true',
  },
  {
    id: '11',
    name: 'Trịnh Văn Hải',
    email: 'hai.trinh@company.com',
    phone: '0918765432',
    position: 'Nhân viên',
    department: 'Marketing',
    joinDate: '2023-08-10',
    status: 'false',
  },
  {
    id: '12',
    name: 'Nguyễn Thị Hoa',
    email: 'hoa.nguyen@company.com',
    phone: '0927654321',
    position: 'Nhân viên',
    department: 'Kinh doanh',
    joinDate: '2024-01-25',
    status: 'true',
  },
  {
    id: '13',
    name: 'Phạm Quốc Bảo',
    email: 'bao.pham@company.com',
    phone: '0936543210',
    position: 'Nhân viên',
    department: 'Kinh doanh',
    joinDate: '2024-03-10',
    status: 'true',
  },
  {
    id: '14',
    name: 'Vũ Thị Mai',
    email: 'mai.vu@company.com',
    phone: '0945432109',
    position: 'Nhân viên',
    department: 'Marketing',
    joinDate: '2024-04-18',
    status: 'true',
  },
  {
    id: '15',
    name: 'Đinh Thanh Tùng',
    email: 'tung.dinh@company.com',
    phone: '0954321098',
    position: 'Thực tập sinh',
    department: 'Kỹ thuật',
    joinDate: '2024-07-02',
    status: 'false',
  },
];

/** Dùng cho trang Check-in/Check-out - filter theo employeeId (number) */
export interface TimesheetRecord {
  id: number;
  employeeId: number;
  employee: string;
  date: string;
  checkIn: string | null;
  checkOut: string | null;
  workingHours: number;
  /** "Đúng giờ" | "Đi muộn" | "Về sớm" | "Vắng" */
  status: string;
}

export const mockTimesheet: TimesheetRecord[] = [
  {
    id: 1,
    employeeId: 1,
    employee: 'Nguyễn Văn An',
    date: '2025-01-27',
    checkIn: '08:00',
    checkOut: '17:00',
    workingHours: 8,
    status: 'Đúng giờ',
  },
  {
    id: 2,
    employeeId: 1,
    employee: 'Nguyễn Văn An',
    date: '2025-01-28',
    checkIn: '08:15',
    checkOut: '17:10',
    workingHours: 7.9,
    status: 'Đi muộn',
  },
  {
    id: 3,
    employeeId: 1,
    employee: 'Nguyễn Văn An',
    date: '2025-01-29',
    checkIn: '08:05',
    checkOut: '17:35',
    workingHours: 8.5,
    status: 'Đúng giờ',
  },
  {
    id: 4,
    employeeId: 1,
    employee: 'Nguyễn Văn An',
    date: '2025-01-30',
    checkIn: '08:20',
    checkOut: '17:15',
    workingHours: 7.9,
    status: 'Đi muộn',
  },
  {
    id: 5,
    employeeId: 1,
    employee: 'Nguyễn Văn An',
    date: '2025-01-31',
    checkIn: '07:55',
    checkOut: '16:50',
    workingHours: 8,
    status: 'Đúng giờ',
  },
  {
    id: 6,
    employeeId: 1,
    employee: 'Nguyễn Văn An',
    date: '2025-02-03',
    checkIn: null,
    checkOut: null,
    workingHours: 0,
    status: 'Vắng',
  },
  {
    id: 7,
    employeeId: 1,
    employee: 'Nguyễn Văn An',
    date: '2025-02-04',
    checkIn: '08:10',
    checkOut: '17:40',
    workingHours: 8.5,
    status: 'Đi muộn',
  },
  {
    id: 8,
    employeeId: 1,
    employee: 'Nguyễn Văn An',
    date: '2025-02-05',
    checkIn: '08:00',
    checkOut: '17:30',
    workingHours: 8.5,
    status: 'Đúng giờ',
  },
  {
    id: 9,
    employeeId: 1,
    employee: 'Nguyễn Văn An',
    date: '2025-02-06',
    checkIn: '08:05',
    checkOut: '16:55',
    workingHours: 7.8,
    status: 'Về sớm',
  },
  {
    id: 10,
    employeeId: 1,
    employee: 'Nguyễn Văn An',
    date: '2025-02-07',
    checkIn: '08:00',
    checkOut: '17:00',
    workingHours: 8,
    status: 'Đúng giờ',
  },
];

/** Dùng cho trang Lịch sử chấm công - status: "true"=đúng giờ, "false"=trễ, "absent"=vắng */
export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  checkIn: string;
  checkOut?: string;
  date: string;
  status: 'true' | 'false' | 'absent';
  workHours?: number;
}

export const mockAttendance: AttendanceRecord[] = [
  {
    id: '1',
    employeeId: '1',
    employeeName: 'Nguyễn Văn An',
    checkIn: '2025-01-27T08:00:00',
    checkOut: '2025-01-27T17:00:00',
    date: '2025-01-27',
    status: 'true',
    workHours: 9,
  },
  {
    id: '2',
    employeeId: '1',
    employeeName: 'Nguyễn Văn An',
    checkIn: '2025-01-28T08:15:00',
    checkOut: '2025-01-28T17:10:00',
    date: '2025-01-28',
    status: 'false',
    workHours: 8.9,
  },
  {
    id: '3',
    employeeId: '1',
    employeeName: 'Nguyễn Văn An',
    checkIn: '2025-01-29T08:05:00',
    checkOut: '2025-01-29T17:35:00',
    date: '2025-01-29',
    status: 'true',
    workHours: 9.5,
  },
  {
    id: '4',
    employeeId: '1',
    employeeName: 'Nguyễn Văn An',
    checkIn: '2025-01-30T08:20:00',
    checkOut: '2025-01-30T17:15:00',
    date: '2025-01-30',
    status: 'false',
    workHours: 8.9,
  },
  {
    id: '5',
    employeeId: '1',
    employeeName: 'Nguyễn Văn An',
    checkIn: '2025-01-31T07:55:00',
    checkOut: '2025-01-31T16:50:00',
    date: '2025-01-31',
    status: 'true',
    workHours: 8.9,
  },
  {
    id: '6',
    employeeId: '1',
    employeeName: 'Nguyễn Văn An',
    date: '2025-02-03',
    status: 'absent',
    checkIn: '',
  },
  {
    id: '7',
    employeeId: '1',
    employeeName: 'Nguyễn Văn An',
    checkIn: '2025-02-04T08:10:00',
    checkOut: '2025-02-04T17:40:00',
    date: '2025-02-04',
    status: 'false',
    workHours: 9.5,
  },
  {
    id: '8',
    employeeId: '1',
    employeeName: 'Nguyễn Văn An',
    checkIn: '2025-02-05T08:00:00',
    checkOut: '2025-02-05T17:30:00',
    date: '2025-02-05',
    status: 'true',
    workHours: 9.5,
  },
  {
    id: '9',
    employeeId: '1',
    employeeName: 'Nguyễn Văn An',
    checkIn: '2025-02-06T08:05:00',
    checkOut: '2025-02-06T16:55:00',
    date: '2025-02-06',
    status: 'true',
    workHours: 8.8,
  },
  {
    id: '10',
    employeeId: '1',
    employeeName: 'Nguyễn Văn An',
    checkIn: '2025-02-07T08:00:00',
    checkOut: '2025-02-07T17:00:00',
    date: '2025-02-07',
    status: 'true',
    workHours: 9,
  },
];
