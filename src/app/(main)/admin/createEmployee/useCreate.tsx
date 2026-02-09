import { createEmployeeAction } from '../actions/employee';
import { apiCreate } from '../api';
import type { EmployeeValidationType } from '@/validations/EmployeeValidation';

type CreateOptions = {
  useServerAction?: boolean;
};

export const useCreateEmployee = (options?: CreateOptions) => {
  const useServerAction = options?.useServerAction ?? false;

  const createEmployee = async (data: EmployeeValidationType) => {
    if (useServerAction) {
      return createEmployeeAction(data);
    }
    return apiCreate(data);
  };

  return { createEmployee };
};