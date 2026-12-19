import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  isNotFoundError,
  toReportErrorMessage,
} from "@/features/reports/api/apiErrorMessage";
import { useRedirectOnUnauthorized } from "@/features/reports/hooks/useRedirectOnUnauthorized";
import { useDeleteReportMutation } from "@/features/reports/hooks/useReportMutation";
import { useReportDetailQuery } from "@/features/reports/hooks/useReportQuery";

const DELETE_ERROR_MESSAGE =
  "削除に失敗しました。時間をおいて再度お試しください。";

export function useReportDetail(reportId: string) {
  const router = useRouter();
  const { data: report, error } = useReportDetailQuery(reportId);
  const deleteMutation = useDeleteReportMutation();
  const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false);

  useRedirectOnUnauthorized(error);
  const isDeleteUnauthorized = useRedirectOnUnauthorized(deleteMutation.error);

  // cacheComponents では遷移元の画面の state が保持されるため、画面を離れるときに初期化する
  const { reset } = deleteMutation;
  useEffect(
    () => () => {
      setDeleteDialogOpen(false);
      reset();
    },
    [reset],
  );

  const isDeleting = deleteMutation.isPending || deleteMutation.isSuccess;

  const deleteErrorMessage = (() => {
    if (!deleteMutation.isError || isDeleteUnauthorized) return undefined;
    return isNotFoundError(deleteMutation.error)
      ? toReportErrorMessage(deleteMutation.error)
      : DELETE_ERROR_MESSAGE;
  })();

  return {
    report,
    isNotFound: isNotFoundError(error),
    isDeleteDialogOpen,
    isDeleting,
    deleteErrorMessage,
    openDeleteDialog: () => setDeleteDialogOpen(true),
    closeDeleteDialog: () => {
      // 削除中にダイアログを閉じて操作が見えなくならないようにする
      if (isDeleting) return;
      setDeleteDialogOpen(false);
      reset();
    },
    handleDeleteConfirm: () =>
      deleteMutation.mutate(reportId, {
        onSuccess: () => router.push("/reports"),
      }),
  };
}
