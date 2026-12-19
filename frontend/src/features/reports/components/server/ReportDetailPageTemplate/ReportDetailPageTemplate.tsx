import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { getReportByIdQuery } from "@/external/handler/report/report.query.server";
import { requireSession } from "@/features/auth/servers/requireSession";
import { reportKeys } from "@/features/reports/queries/keys";
import { getQueryClient } from "@/shared/lib/queryClient";
import { ReportDetail } from "../../client/ReportDetail";

type Props = { reportId: string };

export async function ReportDetailPageTemplate({ reportId }: Props) {
  const session = await requireSession();
  const report = await getReportByIdQuery(session.user.id, reportId);
  // 他ユーザーの日報も存在しない日報と同じく Not Found にする
  if (!report) notFound();

  const queryClient = getQueryClient();
  queryClient.setQueryData(reportKeys.detail(reportId), report);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ReportDetail reportId={reportId} />
    </HydrationBoundary>
  );
}
