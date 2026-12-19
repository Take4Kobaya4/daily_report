import type { FieldErrors, UseFormRegister } from "react-hook-form";
import {
  REPORT_CONTENT_MAX_LENGTH,
  REPORT_TITLE_MAX_LENGTH,
  type ReportRequest,
} from "@/external/dto/report.dto";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { MarkdownPreview } from "../MarkdownPreview";

type Props = {
  register: UseFormRegister<ReportRequest>;
  errors: FieldErrors<ReportRequest>;
  content: string;
  isPreview: boolean;
  togglePreview: () => void;
  handleSubmit: React.FormEventHandler<HTMLFormElement>;
  submitLabel: string;
  isSubmitting: boolean;
  errorMessage?: string;
};

export function ReportFormPresenter({
  register,
  errors,
  content,
  isPreview,
  togglePreview,
  handleSubmit,
  submitLabel,
  isSubmitting,
  errorMessage,
}: Props) {
  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="reportDate">日付</Label>
        <Input
          id="reportDate"
          type="date"
          className="w-auto"
          aria-invalid={errors.reportDate ? true : undefined}
          aria-describedby={errors.reportDate ? "reportDate-error" : undefined}
          {...register("reportDate")}
        />
        {errors.reportDate && (
          <p id="reportDate-error" className="text-sm text-destructive">
            {errors.reportDate.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="title">タイトル</Label>
        <Input
          id="title"
          maxLength={REPORT_TITLE_MAX_LENGTH}
          aria-invalid={errors.title ? true : undefined}
          aria-describedby={errors.title ? "title-error" : undefined}
          {...register("title")}
        />
        {errors.title && (
          <p id="title-error" className="text-sm text-destructive">
            {errors.title.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="content">本文（Markdown）</Label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-pressed={isPreview}
            onClick={togglePreview}
          >
            {isPreview ? "編集に戻る" : "プレビュー"}
          </Button>
        </div>
        {/* プレビュー中も入力値を保持するため、textarea はアンマウントせず非表示にする */}
        <Textarea
          id="content"
          hidden={isPreview}
          rows={16}
          className="min-h-80 font-mono"
          aria-invalid={errors.content ? true : undefined}
          aria-describedby={errors.content ? "content-error" : "content-hint"}
          {...register("content")}
        />
        {isPreview && (
          <div className="min-h-80 rounded-lg border p-4">
            {content.trim() ? (
              <MarkdownPreview content={content} />
            ) : (
              <p className="text-sm text-muted-foreground">
                本文が入力されていません。
              </p>
            )}
          </div>
        )}
        {errors.content ? (
          <p id="content-error" className="text-sm text-destructive">
            {errors.content.message}
          </p>
        ) : (
          <p id="content-hint" className="text-sm text-muted-foreground">
            {content.length.toLocaleString("ja-JP")} /{" "}
            {REPORT_CONTENT_MAX_LENGTH.toLocaleString("ja-JP")} 文字
          </p>
        )}
      </div>

      {errorMessage && (
        <p role="alert" className="text-sm text-destructive">
          {errorMessage}
        </p>
      )}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "保存中..." : submitLabel}
      </Button>
    </form>
  );
}
