'use server';

import type { EmployeeValidationType } from '@/validations/EmployeeValidation';

const getApiUrl = () => process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

export async function createEmployeeAction(data: EmployeeValidationType) {
  const res = await fetch(`${getApiUrl()}/employee`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error('Không thể tạo nhân viên');
  }

  return res.json();
}

export async function updateEmployeeAction(
  id: string,
  data: EmployeeValidationType
) {
  const res = await fetch(`${getApiUrl()}/employee/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error('Không thể cập nhật nhân viên');
  }

  return res.json();
}
