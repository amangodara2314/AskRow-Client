export type SuccessResponse<T> = {
  message: string;
  success: boolean;
  data: T;
};
