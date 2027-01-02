import { registerUser } from "@/services/authService";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";

export default function useRegister() {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: registerUser,
    onSuccess: (_, variables) => {
      navigate("/verify-email", {
        replace: true,
        state: { email: variables.email },
      });
    },
  });
}
