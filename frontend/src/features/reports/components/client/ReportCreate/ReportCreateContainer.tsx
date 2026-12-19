"use client";

import { ReportCreatePresenter } from "./ReportCreatePresenter";
import { useReportCreate } from "./useReportCreate";

type Props = {
  /** YYYY-MM-DD。サーバーとブラウザで日付がずれないよう PageTemplate から渡す */
  today: string;
};

export function ReportCreateContainer({ today }: Props) {
  const createProps = useReportCreate(today);

  return <ReportCreatePresenter {...createProps} />;
}
