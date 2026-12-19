import { useRouter } from "next/navigation";
import { useEffect } from "react";
import type { ReportRequest } from "@/external/dto/report.dto";
import { toReportErrorMessage } from "@/features/reports/api/apiErrorMessage";
import { useRedirectOnUnauthorized } from "@/features/reports/hooks/useRedirectOnUnauthorized";
import { useCreateReportMutation } from "@/features/reports/hooks/useReportMutation";

export function useReportCreate(today: string) {
  const router = useRouter();
  const createMutation = useCreateReportMutation();
  const isUnauthorized = useRedirectOnUnauthorized(createMutation.error);

  // cacheComponents では遷移元の画面の state が保持されるため、画面を離れるときに送信状態を初期化する
  const { reset } = createMutation;
  useEffect(() => () => reset(), [reset]);

  return {
    defaultValues: { reportDate: today, title: "", content: "" },
    // 成功後も画面遷移までは無効化し、二重送信を防ぐ
    isSubmitting: createMutation.isPending || createMutation.isSuccess,
    errorMessage:
      createMutation.isError && !isUnauthorized
        ? toReportErrorMessage(createMutation.error)
        : undefined,
    onSubmit: (values: ReportRequest) =>
      createMutation.mutate(values, {
        onSuccess: (report) => router.push(`/reports/${report.id}`),
      }),
  };
}
