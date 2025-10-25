
import axios, { AxiosInstance, AxiosRequestConfig, AxiosError, AxiosResponse } from "axios";

// Create Axios instance
const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_APP_API_URL || "https://carpoobackend.onrender.com/api-v1/",
  timeout: 10000,
});

// Request Interceptor
axiosInstance.interceptors.request.use(
  (config: AxiosRequestConfig): AxiosRequestConfig => {
    const apiKey =
      import.meta.env.VITE_X_API_KEY ||
      "BCXmQZYTEn6z9NhufvKSde5e69mAyKnFrvrnJB3NCuTUlw4UinrisUa4Y2a6bwzE74iUmOFFqbvigWxasdfasdefasv";

    config.headers = config.headers || {};
    config.headers["x-api-key"] = apiKey;

    // Example: Optional auth token
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    if (!(config.data instanceof FormData)) {
      config.headers["Content-Type"] = "application/json";
      config.headers["Accept"] = "application/json";
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => response,
  (error: AxiosError) => {
    const errorMessage = (error.response?.data as any)?.message || error.message;
    console.error("API error:", errorMessage);
    return Promise.reject(error);
  }
);

export default axiosInstance;
