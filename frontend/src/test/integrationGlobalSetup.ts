import { execSync } from "node:child_process";
import { TEST_DATABASE_URL } from "./testDatabaseUrl";

/**
 * 結合テストの前に、テスト用 DB へマイグレーションを適用する。
 * データの削除（migrate reset）は行わず、各テストの beforeEach でテーブルの中身だけを片付ける。
 */
export default function setup() {
  // 誤って開発用・本番用の DB を初期化しないための安全装置
  const databaseName = new URL(TEST_DATABASE_URL).pathname.slice(1);
  if (!databaseName.endsWith("_test")) {
    throw new Error(
      `結合テストの DB 名は _test で終わる必要があります: ${databaseName}`,
    );
  }

  execSync("pnpm exec prisma migrate deploy", {
    env: { ...process.env, DATABASE_URL: TEST_DATABASE_URL },
    stdio: "inherit",
  });
}
