import type { Metadata } from "next";
import { ReportNewPageTemplate } from "@/features/reports/components/server/ReportNewPageTemplate";

export const metadata: Metadata = {
  title: "日報作成 | Daily Report",
};

export default function Page() {
  return <ReportNewPageTemplate />;
}
