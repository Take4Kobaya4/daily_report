import { describe, expect, it } from "vitest";
import { APP_TIME_ZONE, formatDateInTimeZone } from "./date";

describe("formatDateInTimeZone", () => {
  it("YYYY-MM-DD 形式で返す", () => {
    expect(
      formatDateInTimeZone(new Date("2026-01-05T03:00:00Z"), APP_TIME_ZONE),
    ).toBe("2026-01-05");
  });

  it("UTC では前日でも、日本時間で日付が変わっていれば翌日になる", () => {
    // UTC 2026-12-18 15:00 = 日本時間 2026-12-19 00:00
    const date = new Date("2026-12-18T15:00:00Z");
    expect(formatDateInTimeZone(date, "UTC")).toBe("2026-12-18");
    expect(formatDateInTimeZone(date, APP_TIME_ZONE)).toBe("2026-12-19");
  });

  it("日本時間の 23:59 はまだ当日", () => {
    expect(
      formatDateInTimeZone(new Date("2026-12-19T14:59:59Z"), APP_TIME_ZONE),
    ).toBe("2026-12-19");
  });
});
