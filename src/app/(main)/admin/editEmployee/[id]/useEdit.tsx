import { updateEmployeeAction } from '../../actions/employee';
import { apiGetById, apiUpdate } from '../../api';
import type { EmployeeValidationType } from '@/validations/EmployeeValidation';

type EditOptions = {
  useServerAction?: boolean;
};

export const useEditEmployee = (options?: EditOptions) => {
  const useServerAction = options?.useServerAction ?? false;

  const editEmployee = async (id: string, data: EmployeeValidationType) => {
    if (useServerAction) {
      return updateEmployeeAction(id, data);
    }
    const response = await apiUpdate(id, data);
    return response?.data ?? response;
  };

  const getEmployeeById = async (id: string) => {
    const response = await apiGetById(id);
    return response?.data ?? response;
  };

  return { editEmployee, getEmployeeById };
};
