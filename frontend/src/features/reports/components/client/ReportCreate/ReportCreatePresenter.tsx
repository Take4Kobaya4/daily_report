import Link from "next/link";
import type { ReportRequest } from "@/external/dto/report.dto";
import { ReportForm } from "../ReportForm";

type Props = {
  defaultValues: ReportRequest;
  isSubmitting: boolean;
  errorMessage?: string;
  onSubmit: (values: ReportRequest) => void;
};

export function ReportCreatePresenter(props: Props) {
  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <Link
          href="/reports"
          className="text-sm text-muted-foreground underline-offset-4 hover:underline"
        >
          ← 日報一覧へ戻る
        </Link>
        <h1 className="text-xl font-semibold">日報作成</h1>
      </div>
      <ReportForm submitLabel="保存する" {...props} />
    </section>
  );
}
