import axios, { AxiosResponse } from "../utils/axios";
import { errorData, ErrorResponse } from "../utils/errorHandler";
const getHeaders = (isFormData: boolean) =>
  isFormData
    ? {
        "Content-Type": "multipart/form-data",
        Accept: "multipart/form-data",
      }
    : {};
const AxiosHelper = {
  getData: async <T = any>(url: string, params: Record<string, any> = {}): Promise<T | ErrorResponse> => {
    try {
      const response: AxiosResponse<T> = await axios.get(url, {
        params,
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      return errorData(error);
    }
  },

  postData: async <T = any>(url: string, data: any = {}, isFormData = false): Promise<T | ErrorResponse> => {
    try {
      const response: AxiosResponse<T> = await axios.post(url, data, {
        headers: getHeaders(isFormData),
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      return errorData(error);
    }
  },

  putData: async <T = any>(url: string, data: any = {}, isFormData = false): Promise<T | ErrorResponse> => {
    try {
      const response: AxiosResponse<T> = await axios.put(url, data, {
        headers: getHeaders(isFormData),
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      return errorData(error);
    }
  },

  patchData: async <T = any>(url: string, data: any = {}): Promise<T | ErrorResponse> => {
    try {
      const response: AxiosResponse<T> = await axios.patch(url, data, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      return errorData(error);
    }
  },

  deleteData: async <T = any>(url: string): Promise<T | ErrorResponse> => {
    try {
      const response: AxiosResponse<T> = await axios.delete(url, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      return errorData(error);
    }
  },
};

export default AxiosHelper;
