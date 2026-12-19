import { renderToStaticMarkup } from "react-dom/server";
import type { UseFormRegister } from "react-hook-form";
import { describe, expect, it } from "vitest";
import type { ReportRequest } from "@/external/dto/report.dto";
import { ReportFormPresenter } from "./ReportFormPresenter";

// 表示だけを検証するため、react-hook-form の register を最小限の偽物にする
const register = ((name: keyof ReportRequest) => ({
  name,
  onChange: async () => {},
  onBlur: async () => {},
  ref: () => {},
})) as UseFormRegister<ReportRequest>;

const render = (
  props: Partial<Parameters<typeof ReportFormPresenter>[0]> = {},
) =>
  renderToStaticMarkup(
    <ReportFormPresenter
      register={register}
      errors={{}}
      content=""
      isPreview={false}
      togglePreview={() => {}}
      handleSubmit={() => {}}
      submitLabel="保存する"
      isSubmitting={false}
      {...props}
    />,
  );

describe("ReportFormPresenter", () => {
  it("入力エラーを入力欄の下に表示し、aria-invalid を付ける", () => {
    const html = render({
      errors: { title: { type: "too_small", message: "タイトルは必須です" } },
    });
    expect(html).toContain("タイトルは必須です");
    expect(html).toMatch(/id="title"[^>]*aria-invalid="true"/);
  });

  it("保存中は送信ボタンを無効化する（二重送信防止）", () => {
    const html = render({ isSubmitting: true });
    expect(html).toMatch(/<button[^>]*type="submit"[^>]*disabled/);
    expect(html).toContain("保存中...");
  });

  it("サーバーエラーを表示する", () => {
    expect(render({ errorMessage: "保存に失敗しました。" })).toContain(
      "保存に失敗しました。",
    );
  });

  it("プレビュー中は本文を Markdown で描画し、textarea は非表示で保持する", () => {
    const html = render({ isPreview: true, content: "# 見出し" });
    expect(html).toContain("<h1>見出し</h1>");
    expect(html).toMatch(/<textarea[^>]*hidden/);
    expect(html).toContain("編集に戻る");
  });
});
