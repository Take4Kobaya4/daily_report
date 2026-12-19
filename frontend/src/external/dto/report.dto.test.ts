import { describe, expect, it } from "vitest";
import {
  REPORT_CONTENT_MAX_LENGTH,
  REPORT_TITLE_MAX_LENGTH,
  ReportRequestSchema,
} from "./report.dto";

const valid = { reportDate: "2026-12-19", title: "日報", content: "# 本文" };

describe("ReportRequestSchema", () => {
  it("正しい入力を受け付け、タイトルの前後の空白を取り除く", () => {
    const result = ReportRequestSchema.safeParse({
      ...valid,
      title: "  日報 ",
    });
    expect(result.success && result.data.title).toBe("日報");
  });

  it("本文は Markdown の一部として前後の空白を保持する", () => {
    const content = "  - 項目\n";
    const result = ReportRequestSchema.safeParse({ ...valid, content });
    expect(result.success && result.data.content).toBe(content);
  });

  it.each([
    [
      "日付の形式が不正",
      { reportDate: "2026/12/19" },
      "日付を入力してください",
    ],
    ["存在しない日付", { reportDate: "2026-02-30" }, "日付を入力してください"],
    ["空白だけのタイトル", { title: "   " }, "タイトルは必須です"],
    ["空の本文", { content: "" }, "本文は必須です"],
    [
      "長すぎるタイトル",
      { title: "a".repeat(REPORT_TITLE_MAX_LENGTH + 1) },
      `タイトルは${REPORT_TITLE_MAX_LENGTH}文字以内で入力してください`,
    ],
    [
      "長すぎる本文",
      { content: "a".repeat(REPORT_CONTENT_MAX_LENGTH + 1) },
      `本文は${REPORT_CONTENT_MAX_LENGTH}文字以内で入力してください`,
    ],
  ])("%s はエラーになる", (_, override, message) => {
    const result = ReportRequestSchema.safeParse({ ...valid, ...override });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe(message);
  });

  it("上限ちょうどの文字数は受け付ける", () => {
    const result = ReportRequestSchema.safeParse({
      ...valid,
      title: "a".repeat(REPORT_TITLE_MAX_LENGTH),
      content: "a".repeat(REPORT_CONTENT_MAX_LENGTH),
    });
    expect(result.success).toBe(true);
  });

  it("userId を送っても結果に含めない", () => {
    const result = ReportRequestSchema.safeParse({ ...valid, userId: "evil" });
    expect(result.success && "userId" in result.data).toBe(false);
  });
});
