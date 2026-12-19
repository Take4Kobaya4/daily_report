import { useRouter } from "next/navigation";
import { useEffect } from "react";
import type { ReportRequest } from "@/external/dto/report.dto";
import {
  isNotFoundError,
  toReportErrorMessage,
} from "@/features/reports/api/apiErrorMessage";
import { useRedirectOnUnauthorized } from "@/features/reports/hooks/useRedirectOnUnauthorized";
import { useUpdateReportMutation } from "@/features/reports/hooks/useReportMutation";
import { useReportDetailQuery } from "@/features/reports/hooks/useReportQuery";

export function useReportEdit(reportId: string) {
  const router = useRouter();
  const { data: report, error } = useReportDetailQuery(reportId);
  const updateMutation = useUpdateReportMutation(reportId);

  useRedirectOnUnauthorized(error);
  const isUpdateUnauthorized = useRedirectOnUnauthorized(updateMutation.error);

  // cacheComponents では遷移元の画面の state が保持されるため、画面を離れるときに送信状態を初期化する
  const { reset } = updateMutation;
  useEffect(() => () => reset(), [reset]);

  return {
    reportId,
    defaultValues: report
      ? {
          reportDate: report.reportDate,
          title: report.title,
          content: report.content,
        }
      : undefined,
    // 日報が更新されたらフォームを作り直し、最新の内容を初期値にする
    formKey: report?.updatedAt,
    isNotFound: isNotFoundError(error),
    // 成功後も画面遷移までは無効化し、二重送信を防ぐ
    isSubmitting: updateMutation.isPending || updateMutation.isSuccess,
    errorMessage:
      updateMutation.isError && !isUpdateUnauthorized
        ? toReportErrorMessage(updateMutation.error)
        : undefined,
    onSubmit: (values: ReportRequest) =>
      updateMutation.mutate(values, {
        onSuccess: () => router.push(`/reports/${reportId}`),
      }),
  };
}
