import type { Metadata } from "next";
import { ReportDetailPageTemplate } from "@/features/reports/components/server/ReportDetailPageTemplate";

export const metadata: Metadata = {
  title: "日報詳細 | Daily Report",
};

export default async function Page(props: PageProps<"/reports/[id]">) {
  const { id } = await props.params;

  return <ReportDetailPageTemplate reportId={id} />;
}
