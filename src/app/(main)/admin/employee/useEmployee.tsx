 import useSWR from "swr";
import {apiGet, apiGetById, apiCreate, apiUpdate, apiDelete} from "../api";
import { isError } from "postcss/lib/css-syntax-error";

export const useEmployee = () => {
  const { data, error, mutate } = useSWR("employees", apiGet,{
    revalidateOnFocus: false,
    dedupingInterval: 6000,
  });


  return {
    employees: data,
    isLoading: !error && !data,
    isError: error,
    mutate,
  };
}  