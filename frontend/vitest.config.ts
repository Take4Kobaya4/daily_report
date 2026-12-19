import path from "node:path";
import { fileURLToPath } from "node:url";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";
import { TEST_DATABASE_URL } from "./src/test/testDatabaseUrl";

const dirname =
  typeof __dirname !== "undefined"
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url));

const INTEGRATION_TEST_PATTERN = "src/**/*.integration.test.{ts,tsx}";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.join(dirname, "src"),
      // server-only は Server Components の外で import すると例外を投げるため、テストでは空のモジュールに差し替える
      "server-only": path.join(dirname, "src/test/serverOnlyStub.ts"),
    },
  },
  test: {
    projects: [
      {
        // 純粋関数・Zod スキーマ・表示（react-dom/server による静的描画）のテスト。DB もブラウザも使わない
        extends: true,
        test: {
          name: "unit",
          environment: "node",
          include: ["src/**/*.test.{ts,tsx}"],
          exclude: [INTEGRATION_TEST_PATTERN],
        },
      },
      {
        // Route Handler から DB までを通す結合テスト（PostgreSQL が必要）
        extends: true,
        test: {
          name: "integration",
          environment: "node",
          include: [INTEGRATION_TEST_PATTERN],
          globalSetup: ["src/test/integrationGlobalSetup.ts"],
          env: { DATABASE_URL: TEST_DATABASE_URL },
          // 同じ DB を使うため、ファイル単位でも直列に実行する
          fileParallelism: false,
        },
      },
      {
        extends: true,
        plugins: [
          // The plugin will run tests for the stories defined in your Storybook config
          // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest({ configDir: path.join(dirname, ".storybook") }),
        ],
        test: {
          name: "storybook",
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },
});
