import { describe, expect, it } from "vitest";
import { toReportResponse } from "./report.converter";

describe("toReportResponse", () => {
  it("日付は YYYY-MM-DD、日時は ISO 形式にし、userId を含めない", () => {
    const response = toReportResponse({
      id: "id-1",
      userId: "user-1",
      title: "t",
      content: "c",
      reportDate: new Date("2026-12-19T00:00:00Z"),
      createdAt: new Date("2026-12-19T01:02:03.456Z"),
      updatedAt: new Date("2026-12-19T04:05:06.789Z"),
    });

    expect(response).toEqual({
      id: "id-1",
      title: "t",
      content: "c",
      reportDate: "2026-12-19",
      createdAt: "2026-12-19T01:02:03.456Z",
      updatedAt: "2026-12-19T04:05:06.789Z",
    });
  });
});
