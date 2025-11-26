import config from "./config";
import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { ElMessage } from "element-plus";
import { getToken, removeToken } from "../auth";
const { baseURL } = config;
import router from "@/router";

//创建axios实例
const service = axios.create({
  baseURL: baseURL, // api 的 base_url
  timeout: 10000, // 请求超时时间
  withCredentials: false, // 禁用 Cookie 等信息
});

service.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (getToken()) {
    config.headers.Authorization = "Bearer " + getToken(); // 让每个请求携带自定义token
  }
  return config;
});

service.interceptors.response.use(
  async (response: AxiosResponse<any>) => {
    let { data } = response;
    const config = response.config;

    if (!data) {
      // 返回“[HTTP]请求没有返回值”;
      throw new Error();
    }
    if (data.code === 401) {
      ElMessage.error("登录过期，请重新登录");
      removeToken();
      router.replace("/login");
      return Promise.reject(data);
    } else if (data.code === 200) {
      return data;
    } else {
      ElMessage.error(data.message || "Error");
      return Promise.reject(data);
    }
  },
  (error: AxiosError<any>) => {
    let { message } = error;
    ElMessage({
      message: error?.response?.data?.message || message,
      type: "error",
      grouping: true,
    });

    return Promise.reject(error);
  }
);

export default service;
