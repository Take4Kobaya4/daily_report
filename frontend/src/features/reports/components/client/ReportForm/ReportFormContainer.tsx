"use client";

import type { ReportRequest } from "@/external/dto/report.dto";
import { ReportFormPresenter } from "./ReportFormPresenter";
import { useReportForm } from "./useReportForm";

type Props = {
  defaultValues: ReportRequest;
  submitLabel: string;
  isSubmitting: boolean;
  errorMessage?: string;
  onSubmit: (values: ReportRequest) => void;
};

export function ReportFormContainer({
  defaultValues,
  onSubmit,
  ...rest
}: Props) {
  const form = useReportForm({ defaultValues, onSubmit });

  return <ReportFormPresenter {...form} {...rest} />;
}
