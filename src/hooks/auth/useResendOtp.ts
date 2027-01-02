import { resendOtp } from "@/services/authService";
import { useMutation } from "@tanstack/react-query";

export default function useResendOtp() {
  return useMutation({
    mutationFn: resendOtp,
  });
}
