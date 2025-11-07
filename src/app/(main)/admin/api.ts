import baseApi from "@/utils/baseApi";

export const apiGet = async () => {
  const response = await baseApi.get("/employee");
  return response.data;
}

export const apiGetById = async (id: string) => {
  const response = await baseApi.get(`/employee/${id}`);
  return response.data;
}
export const apiCreate = async (data: any) => {
  const response = await baseApi.post("/employee", data);
  return response.data;
}

export const apiUpdate = async (id:string , data:any) => {
  const response = await baseApi.put(`/employee/${id}`, data);
  return response.data;
}

export const apiDelete = async (id:string) => {
  const response = await baseApi.delete(`/employee/${id}`);
  return response.data;
} 
