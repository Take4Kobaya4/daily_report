import Link from "next/link";
import type { ReportResponse } from "@/external/dto/report.dto";
import { Button, buttonVariants } from "@/shared/components/ui/button";
import { MarkdownPreview } from "../MarkdownPreview";
import { ReportDeleteDialog } from "./ReportDeleteDialog";
import { ReportNotFound } from "./ReportNotFound";

type Props = {
  report?: ReportResponse;
  isNotFound: boolean;
  isDeleteDialogOpen: boolean;
  isDeleting: boolean;
  deleteErrorMessage?: string;
  openDeleteDialog: () => void;
  closeDeleteDialog: () => void;
  handleDeleteConfirm: () => void;
};

export function ReportDetailPresenter({
  report,
  isNotFound,
  isDeleteDialogOpen,
  isDeleting,
  deleteErrorMessage,
  openDeleteDialog,
  closeDeleteDialog,
  handleDeleteConfirm,
}: Props) {
  if (isNotFound) return <ReportNotFound />;
  if (!report) return <p>読み込み中...</p>;

  return (
    <article className="space-y-6">
      <div className="space-y-1">
        <Link
          href="/reports"
          className="text-sm text-muted-foreground underline-offset-4 hover:underline"
        >
          ← 日報一覧へ戻る
        </Link>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <time
              dateTime={report.reportDate}
              className="text-sm text-muted-foreground"
            >
              {report.reportDate}
            </time>
            <h1 className="text-2xl font-semibold break-words">
              {report.title}
            </h1>
          </div>
          <div className="flex gap-2">
            <Link
              href={`/reports/${report.id}/edit`}
              className={buttonVariants({ variant: "outline" })}
            >
              編集
            </Link>
            <Button
              type="button"
              variant="destructive"
              onClick={openDeleteDialog}
            >
              削除
            </Button>
          </div>
        </div>
      </div>

      <div className="rounded-lg border p-6">
        <MarkdownPreview content={report.content} />
      </div>

      <ReportDeleteDialog
        title={report.title}
        open={isDeleteDialogOpen}
        isDeleting={isDeleting}
        errorMessage={deleteErrorMessage}
        onClose={closeDeleteDialog}
        onConfirm={handleDeleteConfirm}
      />
    </article>
  );
}
