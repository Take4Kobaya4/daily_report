import { ApiError } from "./reportApi";

export const UNAUTHORIZED_STATUS = 401;
const NOT_FOUND_STATUS = 404;
const VALIDATION_ERROR_STATUS = 422;

export function isUnauthorizedError(error: unknown): boolean {
  return error instanceof ApiError && error.status === UNAUTHORIZED_STATUS;
}

export function isNotFoundError(error: unknown): boolean {
  return error instanceof ApiError && error.status === NOT_FOUND_STATUS;
}

/** 日報 API の失敗をユーザー向けのメッセージに変換する（401 は呼び出し元でログイン画面へ遷移させる） */
export function toReportErrorMessage(error: unknown): string {
  if (isNotFoundError(error)) {
    return "日報が見つかりません。削除された可能性があります。";
  }
  // フィールド単位の表示はエラーレスポンスの形式が決まってから対応する
  if (error instanceof ApiError && error.status === VALIDATION_ERROR_STATUS) {
    return "入力内容を確認してください。";
  }
  return "保存に失敗しました。時間をおいて再度お試しください。";
}
