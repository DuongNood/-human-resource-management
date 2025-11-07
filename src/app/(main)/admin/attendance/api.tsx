import baseApi from "@/utils/baseApi";

export const apiGet = async () => {
  const response = await baseApi.get("/attendance");
  return response.data;
}

export const apiGetById = async (id: string) => {
  const response = await baseApi.get(`/attendance/${id}`);
  return response.data;
}
export const apiCreate = async (data: any) => {
  const response = await baseApi.post("/attendance", data);
  return response.data;
}

export const apiUpdate = async (id:string , data:any) => {
  const response = await baseApi.put(`/attendance/${id}`, data);
  return response.data;
}

export const apiDelete = async (id:string) => {
  const response = await baseApi.delete(`/attendance/${id}`);
  return response.data;
} 
