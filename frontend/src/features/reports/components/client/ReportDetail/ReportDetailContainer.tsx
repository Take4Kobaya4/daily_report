"use client";

import { ReportDetailPresenter } from "./ReportDetailPresenter";
import { useReportDetail } from "./useReportDetail";

type Props = { reportId: string };

export function ReportDetailContainer({ reportId }: Props) {
  const detail = useReportDetail(reportId);

  return <ReportDetailPresenter {...detail} />;
}
