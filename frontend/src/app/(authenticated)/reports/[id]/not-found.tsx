import Link from "next/link";

// 他ユーザーの日報も存在を秘匿するため、存在しない日報と同じ表示にする
export default function NotFound() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">日報が見つかりません</h1>
      <p className="text-muted-foreground">
        削除されたか、URL が間違っている可能性があります。
      </p>
      <Link href="/reports" className="underline underline-offset-4">
        日報一覧へ戻る
      </Link>
    </div>
  );
}
