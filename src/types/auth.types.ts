export type LoginUserResponse = {
  name: string;
  email: string;
  isVerified?: boolean;
  _id: string;
  accessToken: string;
  sessionId: string;
};
