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
      console.log("Login data", res);
      const { accessToken, sessionId, ...userData } = res.data;
      queryClient.setQueryData(queryKeys.auth.currentUser, userData);
      setCookie("accessToken", accessToken, 7, "/");
      navigate("/", { replace: true });
    },

    onError: (error: any) => {
      console.error("Login error", error);
    },
  });
}
