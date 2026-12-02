import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authApi } from "../lib/api";

export const ADMIN_AUTH_QUERY_KEY = ["admin", "auth", "me"];

export function useAdminSession() {
  return useQuery({
    queryKey: ADMIN_AUTH_QUERY_KEY,
    queryFn: async () => {
      const data = await authApi.me();
      return data.user;
    },
    retry: false,
    staleTime: 60 * 1000,
  });
}

export function useAdminLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials) => authApi.login(credentials),
    onSuccess: (data) => {
      queryClient.setQueryData(ADMIN_AUTH_QUERY_KEY, data.user);
    },
  });
}

export function useAdminLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authApi.logout(),
    onSettled: () => {
      queryClient.removeQueries({ queryKey: ["admin"] });
      queryClient.setQueryData(ADMIN_AUTH_QUERY_KEY, null);
    },
  });
}
