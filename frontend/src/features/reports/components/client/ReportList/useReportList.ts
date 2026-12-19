import { useRedirectOnUnauthorized } from "@/features/reports/hooks/useRedirectOnUnauthorized";
import { useReportListQuery } from "@/features/reports/hooks/useReportQuery";

export function useReportList() {
  const { data, isPending, isError, error } = useReportListQuery();
  const isUnauthorized = useRedirectOnUnauthorized(error);

  return {
    reports: data ?? [],
    isLoading: isPending,
    isError: isError && !isUnauthorized,
  };
}
