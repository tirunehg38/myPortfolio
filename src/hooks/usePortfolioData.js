import { useQuery } from "@tanstack/react-query";
import { publicApi } from "../lib/api";

export const PUBLIC_BOOTSTRAP_KEY = ["public", "bootstrap"];
export const PUBLIC_PROJECTS_KEY = ["public", "projects"];

export function usePortfolioBootstrap() {
  return useQuery({
    queryKey: PUBLIC_BOOTSTRAP_KEY,
    queryFn: () => publicApi.getBootstrap(),
    staleTime: 30 * 1000,
    refetchOnWindowFocus: true,
    retry: 1,
  });
}

export function usePublicProjects() {
  return useQuery({
    queryKey: PUBLIC_PROJECTS_KEY,
    queryFn: async () => {
      const res = await publicApi.getProjects();
      return res.projects || [];
    },
    staleTime: 30 * 1000,
    refetchOnWindowFocus: true,
    retry: 1,
  });
}
