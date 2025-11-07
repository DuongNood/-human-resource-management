import { apiGet } from "./api";
import useSWR from "swr";

export const useAttendance = () => {
  const { data, error, mutate } = useSWR("attendances", apiGet,{
    revalidateOnFocus: false,
    dedupingInterval: 6000,
  });
  return {
    attendances: data,
    isLoading: !error && !data,
    isError: error,
    mutate,
  };
}