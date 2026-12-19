"use client";

import { ReportEditPresenter } from "./ReportEditPresenter";
import { useReportEdit } from "./useReportEdit";

type Props = { reportId: string };

export function ReportEditContainer({ reportId }: Props) {
  const editProps = useReportEdit(reportId);

  return <ReportEditPresenter {...editProps} />;
}
