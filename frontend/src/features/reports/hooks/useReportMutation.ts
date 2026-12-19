import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ReportRequest } from "@/external/dto/report.dto";
import { reportApi } from "@/features/reports/api/reportApi";
import { reportKeys } from "@/features/reports/queries/keys";

export function useCreateReportMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: reportApi.create,
    onSuccess: (report) => {
      queryClient.setQueryData(reportKeys.detail(report.id), report);
      return queryClient.invalidateQueries({ queryKey: reportKeys.lists() });
    },
  });
}

export function useUpdateReportMutation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: ReportRequest) => reportApi.update(id, input),
    onSuccess: (report) => {
      queryClient.setQueryData(reportKeys.detail(id), report);
      return queryClient.invalidateQueries({ queryKey: reportKeys.lists() });
    },
  });
}

export function useDeleteReportMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: reportApi.remove,
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: reportKeys.detail(id) });
      return queryClient.invalidateQueries({ queryKey: reportKeys.lists() });
    },
  });
}
