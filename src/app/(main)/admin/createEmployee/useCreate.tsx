import {apiCreate} from "../api";

export const useCreateEmployee = () => {
  const createEmployee = async (data: any) => {
    try {
      const response = await apiCreate(data);
      return response;
    }
    catch (error) {
      throw error;
    }
  };
  return { createEmployee };
}