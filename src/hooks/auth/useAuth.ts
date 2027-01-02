import queryKeys from "@/constants/query-keys";
import { getMe } from "@/services/authService";
import { useQuery } from "@tanstack/react-query";

export default function useAuth() {
  return useQuery({
    queryKey: queryKeys.auth.currentUser,
    queryFn: getMe,
    staleTime: 60 * 15 * 1000,
    gcTime: 60 * 15 * 1000,
    refetchOnWindowFocus: false,
  });
}
