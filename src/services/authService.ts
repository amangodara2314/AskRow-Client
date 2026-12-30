import api, { type ApiResponse } from "@/configs/api";
import type {
  LoginUserRequestBody,
  //   RegisterUserRequestBody,
  //   VerifyOtpRequestBody,
} from "@/lib/auth/schemas";
import type { LoginUserResponse } from "@/types/auth.types";

export const loginUser = async (data: LoginUserRequestBody) => {
  return await api
    .post<ApiResponse<LoginUserResponse>>("/auth/login", data)
    .then((response) => response.data);
};
