import { z } from 'zod';

const POSITIONS = ['Nhân viên', 'Trưởng phòng', 'Giám đốc', 'Thực tập sinh'] as const;
const DEPARTMENTS = ['Kinh doanh', 'Kỹ thuật', 'Nhân sự', 'Marketing'] as const;

export const EmployeeValidation = z.object({
  name: z.string().min(1, 'Họ và tên là bắt buộc').min(2, 'Họ và tên phải có ít nhất 2 ký tự'),
  email: z.string().min(1, 'Email là bắt buộc').email('Email không hợp lệ'),
  phone: z.string().min(1, 'Số điện thoại là bắt buộc').regex(/^[0-9\s+-]+$/, 'Số điện thoại không hợp lệ'),
  joinDate: z.string().min(1, 'Ngày tham gia là bắt buộc'),
  position: z.enum(POSITIONS, { errorMap: () => ({ message: 'Vui lòng chọn chức vụ' }) }),
  department: z.enum(DEPARTMENTS, { errorMap: () => ({ message: 'Vui lòng chọn phòng ban' }) }),
  status: z.enum(['true', 'false'], { errorMap: () => ({ message: 'Vui lòng chọn trạng thái' }) }),
});

export type EmployeeValidationType = z.infer<typeof EmployeeValidation>;
