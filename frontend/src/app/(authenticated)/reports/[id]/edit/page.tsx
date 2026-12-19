import type { Metadata } from "next";
import { ReportEditPageTemplate } from "@/features/reports/components/server/ReportEditPageTemplate";

export const metadata: Metadata = {
  title: "日報編集 | Daily Report",
};

export default async function Page(props: PageProps<"/reports/[id]/edit">) {
  const { id } = await props.params;

  return <ReportEditPageTemplate reportId={id} />;
}
