import { describe, expect, it } from "vitest";
import {
  isNotFoundError,
  isUnauthorizedError,
  toReportErrorMessage,
} from "./apiErrorMessage";
import { ApiError } from "./reportApi";

describe("apiErrorMessage", () => {
  it("401 / 404 を判定する", () => {
    expect(isUnauthorizedError(new ApiError(401))).toBe(true);
    expect(isUnauthorizedError(new ApiError(404))).toBe(false);
    expect(isNotFoundError(new ApiError(404))).toBe(true);
    expect(isNotFoundError(new Error("network"))).toBe(false);
  });

  it.each([
    [new ApiError(404), "日報が見つかりません。削除された可能性があります。"],
    [new ApiError(422), "入力内容を確認してください。"],
    [new ApiError(500), "保存に失敗しました。時間をおいて再度お試しください。"],
    [
      new TypeError("Failed to fetch"),
      "保存に失敗しました。時間をおいて再度お試しください。",
    ],
  ])("%s をユーザー向けのメッセージに変換する", (error, message) => {
    expect(toReportErrorMessage(error)).toBe(message);
  });
});
