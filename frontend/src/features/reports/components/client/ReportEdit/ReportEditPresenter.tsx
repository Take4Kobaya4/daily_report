import Link from "next/link";
import type { ReportRequest } from "@/external/dto/report.dto";
import { ReportForm } from "../ReportForm";

type Props = {
  reportId: string;
  defaultValues?: ReportRequest;
  formKey?: string;
  isNotFound: boolean;
  isSubmitting: boolean;
  errorMessage?: string;
  onSubmit: (values: ReportRequest) => void;
};

export function ReportEditPresenter({
  reportId,
  defaultValues,
  formKey,
  isNotFound,
  isSubmitting,
  errorMessage,
  onSubmit,
}: Props) {
  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <Link
          href={`/reports/${reportId}`}
          className="text-sm text-muted-foreground underline-offset-4 hover:underline"
        >
          ← 日報詳細へ戻る
        </Link>
        <h1 className="text-xl font-semibold">日報編集</h1>
      </div>
      {isNotFound ? (
        <p role="alert" className="text-sm text-destructive">
          日報が見つかりません。削除された可能性があります。
        </p>
      ) : defaultValues ? (
        <ReportForm
          key={formKey}
          defaultValues={defaultValues}
          submitLabel="更新する"
          isSubmitting={isSubmitting}
          errorMessage={errorMessage}
          onSubmit={onSubmit}
        />
      ) : (
        <p>読み込み中...</p>
      )}
    </section>
  );
}
