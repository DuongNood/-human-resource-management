import { z } from 'zod';

export const LoginInput = z.object({
  credentials: z.object({
    username: z.string().min(1, 'Tên đăng nhập là bắt buộc'),
    password: z.string().min(1, 'Mật khẩu là bắt buộc'),
    role: z.enum(['admin', 'employee']),
  }),
});
export type LoginInputType = z.infer<typeof LoginInput>;
