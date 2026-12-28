import type {
  LoginUserRequestBody,
  RegisterUserRequestBody,
  VerifyOtpRequestBody,
} from "@/lib/auth/schemas";

async function notConnected(): Promise<never> {
  throw new Error(
    "Authentication isn't connected yet (see services/authApi.ts).",
  );
}

export const authApi: {
  login(body: LoginUserRequestBody): Promise<void>;
  register(body: RegisterUserRequestBody): Promise<void>;
  verifyOtp(body: VerifyOtpRequestBody): Promise<void>;
  resendOtp(email: string): Promise<void>;
} = {
  login: notConnected,
  register: notConnected,
  verifyOtp: notConnected,
  resendOtp: notConnected,
};

export const AFTER_AUTH_PATH = "/";
export const RESEND_COOLDOWN_SECONDS = 0;

export const errorMessage = (e: unknown) =>
  e instanceof Error ? e.message : "The request failed. Please try again.";
