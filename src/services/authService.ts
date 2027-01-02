import api from "@/configs/api";
import type {
  LoginUserRequestBody,
  RegisterUserRequestBody,
  VerifyOtpRequestBody,
} from "@/lib/auth/schemas";
import type {
  LoginUserResponse,
  RegisterUserResponse,
} from "@/types/auth.types";
import type { SuccessResponse } from "@/types/api.types";

export const loginUser = async (data: LoginUserRequestBody) => {
  const response = await api.post<SuccessResponse<LoginUserResponse>>(
    "/auth/login",
    data,
  );
  return response.data;
};

export const registerUser = async (data: RegisterUserRequestBody) => {
  const response = await api.post<SuccessResponse<RegisterUserResponse>>(
    "/auth/register",
    data,
  );
  return response.data;
};

export const verifyEmail = async (data: VerifyOtpRequestBody) => {
  const response = await api.post<
    SuccessResponse<Pick<LoginUserResponse, "accessToken" | "sessionId">>
  >("/auth/verify-email", data);
  return response.data;
};

export const getMe = async () => {
  const response =
    await api.get<
      SuccessResponse<
        Pick<LoginUserResponse, "name" | "email" | "isVerified" | "_id">
      >
    >("/auth/me");
  return response.data.data;
};

export const resendOtp = async (email: string) => {
  const response = await api.post<SuccessResponse<{ retryCooldown: number }>>(
    "/auth/resend-otp",
    { email },
  );
  return response.data;
};
