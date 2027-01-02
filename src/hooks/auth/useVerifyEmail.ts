import { verifyEmail } from "@/services/authService";
import { setCookie } from "@/utils/cookies";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export default function useVerifyEmail() {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: verifyEmail,
    onSuccess: (res) => {
      const { accessToken } = res.data;
      setCookie("accessToken", accessToken);
      toast.success(res.message);
      navigate("/dashboard");
    },
  });
}
