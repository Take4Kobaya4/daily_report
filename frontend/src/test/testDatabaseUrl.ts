/** 結合テスト用の DB。開発用 DB を壊さないよう、DB 名は _test で終わるものに限定する */
export const TEST_DATABASE_URL =
  process.env.TEST_DATABASE_URL ??
  "postgresql://daily_report:daily_report@localhost:5433/daily_report_test";
