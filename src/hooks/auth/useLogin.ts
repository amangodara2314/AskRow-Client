import queryKeys from "@/constants/query-keys";
import { loginUser } from "@/services/authService";
import { setCookie } from "@/utils/cookies";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

export default function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: loginUser,
    onSuccess: (res) => {
      const { accessToken, name, email, isVerified, _id } = res.data;
      const userData = { name, email, isVerified, _id };
      if (accessToken) {
        setCookie("accessToken", accessToken, 7, "/");
      }

      queryClient.setQueryData(queryKeys.auth.currentUser, userData, {
        updatedAt: Date.now(),
      });

      navigate("/dashboard", { replace: true });
    },

    onError: (error: any) => {
      console.error("Login error", error);
    },
  });
}
