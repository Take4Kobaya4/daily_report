import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Props = { content: string };

// 見出し・リスト・表などの最低限の体裁（@tailwindcss/typography は導入していない）
const MARKDOWN_CLASS_NAME = [
  "space-y-3 break-words leading-relaxed",
  "[&_h1]:text-2xl [&_h1]:font-bold [&_h2]:text-xl [&_h2]:font-bold [&_h3]:text-lg [&_h3]:font-semibold",
  "[&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6",
  "[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4",
  "[&_blockquote]:border-l-4 [&_blockquote]:pl-4 [&_blockquote]:text-muted-foreground",
  "[&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:font-mono [&_code]:text-sm",
  "[&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-muted [&_pre]:p-4 [&_pre_code]:bg-transparent [&_pre_code]:p-0",
  "[&_table]:w-full [&_table]:border-collapse [&_th]:border [&_th]:p-2 [&_th]:text-left [&_td]:border [&_td]:p-2",
  "[&_hr]:border-border",
].join(" ");

/**
 * Markdown を表示する（作成・編集のプレビューと詳細画面で共通）。
 * XSS 対策: rehype-raw を使わないため生 HTML は描画されない（skipHtml で明示的に捨てる）。
 * リンクの javascript: などの危険なスキームは react-markdown の既定の urlTransform が除去する。
 */
export function MarkdownPreview({ content }: Props) {
  return (
    <div className={MARKDOWN_CLASS_NAME}>
      <Markdown remarkPlugins={[remarkGfm]} skipHtml>
        {content}
      </Markdown>
    </div>
  );
}
