// lib/errorHandler.ts
import { AxiosError } from "axios";

export interface ErrorResponse {
  status: number;
  data: any;
  message: string;
}

export const errorData = (error: unknown): ErrorResponse => {
  if (error && typeof error === "object" && "isAxiosError" in error && (error as AxiosError).isAxiosError) {
    const axiosError = error as AxiosError;

    if (axiosError.response) {
      return {
        status: axiosError.response.status,
        data: axiosError.response.data,
        message: (axiosError.response.data as any)?.message || "Something went wrong",
      };
    } else if (axiosError.request) {
      return {
        status: 500,
        data: null,
        message: "No response from server",
      };
    }

    return {
      status: 500,
      data: null,
      message: axiosError.message,
    };
  }

  return {
    status: 500,
    data: null,
    message: "Unexpected error occurred",
  };
};
