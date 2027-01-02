import { getCookie } from "@/utils/cookies";
import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const accessToken = getCookie("accessToken");
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

api.interceptors.response.use(undefined, (error) => {
  const isAxiosError = error.isAxiosError === true;
  const requestUrl = error.config?.url?.split("?")[0].replace(/\/+$/, "");
  const isLoginRequest = requestUrl?.endsWith("/auth/login");

  if (error.response?.status === 401 && !isLoginRequest) {
    window.location.href = "/login";
  }

  if (isAxiosError) {
    console.error("API Error:", {
      message:
        error.response?.data?.message ??
        error.message ??
        "An unknown error occurred",
      status: error.response?.status,
      data: error.response?.data,
      config: error.config,
    });
  }

  return Promise.reject(
    isAxiosError
      ? {
          message:
            error.response?.data?.message ??
            error.message ??
            "An unknown error occurred",
          status: error.response?.status,
          data: error.response?.data,
          config: error.config,
          details: { code: "AXIOS_ERROR" },
        }
      : error,
  );
});

export default api;
