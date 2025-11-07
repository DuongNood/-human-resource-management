import { apiUpdate, apiGetById } from "../../api";

export const useEditEmployee = () => {
  const editEmployee = async (id: string, data: any) => {
    try {
      const response = await apiUpdate(id, data);
      return response.data || response;
    } catch (error) {
      console.error("Lỗi khi cập nhật nhân viên:", error);
      throw error;
    }
  };

  const getEmployeeById = async (id: string) => {
    try {
      const response = await apiGetById(id);
      const data = response.data || response;
      return data;
    } catch (error) {
      console.error("Lỗi khi lấy nhân viên:", error);
      throw error;
    }
  };

  return { editEmployee, getEmployeeById };
};
