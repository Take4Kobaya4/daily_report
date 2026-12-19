import { describe, expect, it } from "vitest";
import { LoginSchema, RegisterSchema } from "./authSchema";

const valid = {
  username: "alice_01.dev",
  email: "alice@example.com",
  password: "password123",
};

describe("RegisterSchema", () => {
  it("正しい入力を受け付ける", () => {
    expect(RegisterSchema.safeParse(valid).success).toBe(true);
  });

  it.each([
    ["ログインIDが短い", { username: "ab" }],
    ["ログインIDが長い", { username: "a".repeat(31) }],
    ["ログインIDに使えない文字", { username: "alice!" }],
    ["メールアドレスの形式が不正", { email: "alice" }],
    ["パスワードが短い", { password: "a".repeat(7) }],
    ["パスワードが長い", { password: "a".repeat(129) }],
  ])("%s はエラーになる", (_, override) => {
    expect(RegisterSchema.safeParse({ ...valid, ...override }).success).toBe(
      false,
    );
  });

  it("文字数の境界値（ID 3・30 文字、パスワード 8・128 文字）を受け付ける", () => {
    for (const override of [
      { username: "abc" },
      { username: "a".repeat(30) },
      { password: "a".repeat(8) },
      { password: "a".repeat(128) },
    ]) {
      expect(RegisterSchema.safeParse({ ...valid, ...override }).success).toBe(
        true,
      );
    }
  });
});

describe("LoginSchema", () => {
  it("形式は問わず、未入力だけをエラーにする", () => {
    expect(
      LoginSchema.safeParse({ username: "a", password: "b" }).success,
    ).toBe(true);
    expect(LoginSchema.safeParse({ username: "", password: "" }).success).toBe(
      false,
    );
  });
});
