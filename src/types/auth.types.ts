export type LoginUserResponse = {
  name: string;
  email: string;
  isVerified?: boolean;
  _id: string;
  accessToken: string;
  sessionId: string;
};

export type RegisterUserResponse = {
  isVerified: boolean;
};

export type VerifyOtp = {
  email: string;
  otp: string;
};
