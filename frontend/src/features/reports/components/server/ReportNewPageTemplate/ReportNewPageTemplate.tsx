import { requireSession } from "@/features/auth/servers/requireSession";
import {
  APP_TIME_ZONE,
  formatDateInTimeZone,
} from "@/features/reports/utils/date";
import { ReportCreate } from "../../client/ReportCreate";

export async function ReportNewPageTemplate() {
  await requireSession();
  // サーバーで決めて渡し、ブラウザとの日付のずれ（ハイドレーションの不一致）を防ぐ
  const today = formatDateInTimeZone(new Date(), APP_TIME_ZONE);

  return <ReportCreate today={today} />;
}
