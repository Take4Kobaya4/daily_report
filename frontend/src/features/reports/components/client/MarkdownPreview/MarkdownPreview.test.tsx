import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MarkdownPreview } from "./MarkdownPreview";

const render = (content: string) =>
  renderToStaticMarkup(<MarkdownPreview content={content} />);

describe("MarkdownPreview", () => {
  it("見出し・リスト・GFM の表とチェックリストを描画する", () => {
    const html = render(
      "# 見出し\n\n- [x] 完了\n\n| a | b |\n|---|---|\n| 1 | 2 |",
    );
    expect(html).toContain("<h1>見出し</h1>");
    expect(html).toContain('type="checkbox"');
    expect(html).toContain("<table>");
  });

  describe("XSS 対策", () => {
    it("生 HTML（script / イベント属性）を描画しない", () => {
      const html = render(
        '<script>alert(1)</script>\n\n<img src=x onerror="alert(2)">',
      );
      expect(html).not.toContain("<script");
      expect(html).not.toContain("<img");
      expect(html).not.toContain("onerror");
    });

    it("javascript: スキームのリンクを無効化する", () => {
      const html = render("[link](javascript:alert(1))");
      expect(html).not.toContain("javascript:");
    });

    it("通常のリンクは残す", () => {
      expect(render("[link](https://example.com)")).toContain(
        'href="https://example.com"',
      );
    });
  });
});
