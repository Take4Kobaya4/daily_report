import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { ReportResponse } from "@/external/dto/report.dto";
import { ReportListContent } from "./ReportListContent";

const report: ReportResponse = {
  id: "11111111-1111-4111-8111-111111111111",
  title: "今日の日報",
  content: "本文",
  reportDate: "2026-12-19",
  createdAt: "2026-12-19T00:00:00.000Z",
  updatedAt: "2026-12-19T00:00:00.000Z",
};

const render = (props: Partial<Parameters<typeof ReportListContent>[0]>) =>
  renderToStaticMarkup(
    <ReportListContent
      reports={[]}
      isLoading={false}
      isError={false}
      {...props}
    />,
  );

describe("ReportListContent", () => {
  it("取得中はローディングを表示する", () => {
    expect(render({ isLoading: true })).toContain('aria-busy="true"');
  });

  it("取得失敗時はエラーメッセージを表示する", () => {
    const html = render({ isError: true });
    expect(html).toContain('role="alert"');
    expect(html).toContain("日報の取得に失敗しました");
  });

  it("0 件のときは空状態と作成への導線を表示する", () => {
    const html = render({});
    expect(html).toContain("まだ日報がありません。");
    expect(html).toContain('href="/reports/new"');
  });

  it("日報ごとに日付・タイトル・詳細へのリンクを表示する", () => {
    const html = render({ reports: [report] });
    expect(html).toContain(`href="/reports/${report.id}"`);
    expect(html).toContain("今日の日報");
    expect(html).toContain('dateTime="2026-12-19"');
  });
});
