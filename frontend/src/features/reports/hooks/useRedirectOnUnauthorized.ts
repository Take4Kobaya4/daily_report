import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { isUnauthorizedError } from "@/features/reports/api/apiErrorMessage";

/** セッション切れで API が 401 を返した場合にログイン画面へ戻す。401 かどうかを返す */
export function useRedirectOnUnauthorized(error: unknown): boolean {
  const router = useRouter();
  const isUnauthorized = isUnauthorizedError(error);

  useEffect(() => {
    if (isUnauthorized) router.replace("/login");
  }, [isUnauthorized, router]);

  return isUnauthorized;
}
