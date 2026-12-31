import api from "@/configs/api";
import type {
  LoginUserRequestBody,
  RegisterUserRequestBody,
  //   VerifyOtpRequestBody,
} from "@/lib/auth/schemas";
import type {
  LoginUserResponse,
  RegisterUserResponse,
} from "@/types/auth.types";

export const loginUser = async (data: LoginUserRequestBody) => {
  return await api.post<LoginUserResponse>("/auth/login", data);
};

export const registerUser = async (data: RegisterUserRequestBody) => {
  return await api.post<RegisterUserResponse>("/auth/register", data);
};
