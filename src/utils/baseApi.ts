
import axios from "axios";

const baseApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_APP_URL, // địa chỉ JSON Server
  headers: {
    "Content-Type": "application/json",
  },
});

export default baseApi;
