# 技術スタック

バージョンの正は `package.json` および各設定ファイルとします。本ドキュメントは用途と導入状況の把握のために使用してください。

## コア技術

| カテゴリ | 技術 | バージョン / 備考 |
| --- | --- | --- |
| Framework | Next.js | 16（App Router） |
| 言語 | TypeScript | 5.x（strict mode） |
| UI | React | 19 |
| コンパイラ | React Compiler | `reactCompiler: true` |
| パッケージ管理 | pnpm | `packageManager` フィールドを参照 |

`next.config.ts` では以下を有効にしています。

| 設定 | 影響 |
| --- | --- |
| `cacheComponents: true` | 動的データ（Cookie・ヘッダー・DB）へのアクセスは `<Suspense>` 内で行う必要がある（[03_app_router.md](./03_app_router.md#cache-components-と-suspense)） |
| `reactCompiler: true` | `useMemo` / `useCallback` による手動メモ化は原則不要 |
| `turbopack.rules` | Tailwind CSS を Turbopack で処理 |

## 主要ライブラリ

| 用途 | ライブラリ | 導入状況 | 備考 |
| --- | --- | --- | --- |
| スタイリング | Tailwind CSS v4 | 導入済み | |
| UI コンポーネント | shadcn/ui（Base UI） | 導入済み | `components.json` の style は `base-nova` |
| アイコン | lucide-react | 導入済み | |
| サーバー状態管理 | TanStack Query v5 | 導入済み | |
| フォーム | React Hook Form | 導入済み | |
| バリデーション | Zod v4 | 導入済み | |
| フォーム × Zod 連携 | @hookform/resolvers | 導入済み | |
| 認証 | Better Auth | 導入済み | `username` プラグイン使用。エンドポイントは `/auth/*` |
| ORM | Prisma 7 | 導入済み | ドライバーアダプター `@prisma/adapter-pg` を使用。クライアントは `src/external/client/database/generated` に生成（git 管理外） |
| DB | PostgreSQL 17 | 導入済み | リポジトリ直下の `compose.yaml` で起動（ホスト側ポート 5433） |
| Markdown 表示 | react-markdown + remark-gfm | 導入済み | 生 HTML は描画しない（`rehype-raw` は使わない）（[07_form_validation.md](./07_form_validation.md#markdown-入力プレビュー)） |
| Lint / Format | Biome | 導入済み | ESLint / Prettier は追加しない |

## テスト・開発ツール

| 用途 | ツール | 導入状況 |
| --- | --- | --- |
| Unit / Component テスト | Vitest | 導入済み（`unit` プロジェクト。表示は `react-dom/server` の静的描画で検証） |
| API 結合テスト | Vitest + PostgreSQL | 導入済み（`integration` プロジェクト。DB 名が `_test` で終わる DB を使用） |
| API モック | MSW | 導入済み（未使用。DOM 環境を用意したコンポーネントテストで使う想定） |
| E2E テスト | Playwright | Vitest Browser Mode 用のみ。E2E テストは未作成（`@playwright/test` 未導入） |
| コンポーネントカタログ | Storybook 10 | 導入済み |
| CI | GitHub Actions | 設定済み（`.github/workflows/ci.yml`） |

ライブラリの追加・変更・削除は、必要性を説明したうえで行ってください（[../AGENTS.md](../AGENTS.md)）。

## 開発環境要件

- Node.js（Next.js 16 の要件を満たすバージョン）
- pnpm（`package.json` の `packageManager` に合わせる）
- Docker Desktop（開発用 PostgreSQL）

初回は `.env.example` を `.env` にコピーし、`pnpm db:up` → `pnpm db:migrate` の順に実行します。

## 主要コマンド

```bash
pnpm dev              # 開発サーバー起動
pnpm build            # 本番ビルド
pnpm lint             # Biome チェック
pnpm format           # Biome フォーマット
pnpm storybook        # Storybook 起動（:6006）
pnpm db:up            # 開発用 PostgreSQL コンテナ起動（:5433）
pnpm db:down          # 開発用 PostgreSQL コンテナ停止
pnpm db:migrate       # マイグレーション作成・適用（prisma migrate dev）
pnpm db:generate      # Prisma Client 生成
pnpm typecheck        # 型チェック（ルートの型を生成してから tsc）
pnpm test             # Unit + API 結合テスト（結合テストは pnpm db:up で DB を起動しておく）
pnpm test:unit        # Unit テストのみ（DB 不要）
pnpm test:integration # API 結合テストのみ
```
