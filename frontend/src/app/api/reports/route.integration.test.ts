import { beforeEach, describe, expect, it, vi } from "vitest";
import { prisma } from "@/external/client/database/prisma";
import { getSessionUserId } from "@/features/auth/servers/getSessionUserId";
import { DELETE, GET as GET_DETAIL, PATCH } from "./[id]/route";
import { GET as GET_LIST, POST } from "./route";

// 認証は Better Auth の責務のため、ここではセッションのユーザー ID だけを差し替える
vi.mock("@/features/auth/servers/getSessionUserId", () => ({
  getSessionUserId: vi.fn(),
}));

const ALICE = "user-alice";
const BOB = "user-bob";
const validBody = {
  reportDate: "2026-12-19",
  title: "日報",
  content: "# 本文",
};

const loginAs = (userId: string | null) =>
  vi.mocked(getSessionUserId).mockResolvedValue(userId);

const jsonRequest = (method: string, body: unknown) =>
  new Request("http://localhost/api/reports", {
    method,
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

const ctx = (id: string) => ({ params: Promise.resolve({ id }) });

async function createReportAs(userId: string, body: object = validBody) {
  loginAs(userId);
  const res = await POST(jsonRequest("POST", body));
  return (await res.json()) as { id: string };
}

beforeEach(async () => {
  await prisma.report.deleteMany();
  await prisma.user.deleteMany();
  await prisma.user.createMany({
    data: [ALICE, BOB].map((id) => ({
      id,
      name: id,
      email: `${id}@example.com`,
    })),
  });
});

describe("未認証", () => {
  it("すべての日報 API が 401 を返す", async () => {
    loginAs(null);
    const responses = await Promise.all([
      GET_LIST(),
      POST(jsonRequest("POST", validBody)),
      GET_DETAIL(new Request("http://localhost"), ctx("x")),
      PATCH(jsonRequest("PATCH", validBody), ctx("x")),
      DELETE(new Request("http://localhost"), ctx("x")),
    ]);
    expect(responses.map((r) => r.status)).toEqual([401, 401, 401, 401, 401]);
  });
});

describe("POST /api/reports", () => {
  it("201 を返し、ログインユーザーの日報として DB に保存する", async () => {
    loginAs(ALICE);
    const res = await POST(
      jsonRequest("POST", { ...validBody, title: "  日報 ", userId: BOB }),
    );

    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body).toMatchObject({ title: "日報", reportDate: "2026-12-19" });
    expect(body).not.toHaveProperty("userId");

    const saved = await prisma.report.findUniqueOrThrow({
      where: { id: body.id },
    });
    // クライアントから送られた userId は無視され、セッションのユーザーになる
    expect(saved.userId).toBe(ALICE);
    expect(saved.reportDate.toISOString()).toBe("2026-12-19T00:00:00.000Z");
  });

  it("JSON として不正な本文は 400", async () => {
    loginAs(ALICE);
    expect((await POST(jsonRequest("POST", "{bad"))).status).toBe(400);
  });

  it("入力値が不正なら 422 で、保存しない", async () => {
    loginAs(ALICE);
    const res = await POST(jsonRequest("POST", { ...validBody, title: " " }));
    expect(res.status).toBe(422);
    expect(await prisma.report.count()).toBe(0);
  });
});

describe("GET /api/reports", () => {
  it("自分の日報だけを日付の新しい順に返す", async () => {
    await createReportAs(ALICE, {
      ...validBody,
      reportDate: "2026-12-18",
      title: "前日",
    });
    await createReportAs(ALICE, {
      ...validBody,
      reportDate: "2026-12-19",
      title: "当日",
    });
    await createReportAs(BOB, { ...validBody, title: "BOB" });

    loginAs(ALICE);
    const res = await GET_LIST();
    expect(res.status).toBe(200);
    const titles = ((await res.json()) as { title: string }[]).map(
      (r) => r.title,
    );
    expect(titles).toEqual(["当日", "前日"]);
  });
});

describe("GET /api/reports/:id", () => {
  it("自分の日報は 200", async () => {
    const { id } = await createReportAs(ALICE);
    loginAs(ALICE);
    const res = await GET_DETAIL(new Request("http://localhost"), ctx(id));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ id, title: "日報" });
  });

  it.each([
    ["他ユーザーの日報", BOB],
    ["存在しない日報", ALICE],
  ])("%s は存在を秘匿して 404", async (_, viewer) => {
    const { id } = await createReportAs(ALICE);
    const targetId = viewer === ALICE ? crypto.randomUUID() : id;
    loginAs(viewer);
    const res = await GET_DETAIL(
      new Request("http://localhost"),
      ctx(targetId),
    );
    expect(res.status).toBe(404);
  });

  it("UUID 形式でない ID は 500 ではなく 404", async () => {
    loginAs(ALICE);
    const res = await GET_DETAIL(new Request("http://localhost"), ctx("abc"));
    expect(res.status).toBe(404);
  });
});

describe("PATCH /api/reports/:id", () => {
  const updated = {
    reportDate: "2026-12-20",
    title: "更新後",
    content: "更新",
  };

  it("自分の日報を更新して 200 を返し、DB に反映する", async () => {
    const { id } = await createReportAs(ALICE);
    loginAs(ALICE);
    const res = await PATCH(jsonRequest("PATCH", updated), ctx(id));

    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject(updated);
    const saved = await prisma.report.findUniqueOrThrow({ where: { id } });
    expect(saved.title).toBe("更新後");
  });

  it("他ユーザーの日報は 404 で、更新しない", async () => {
    const { id } = await createReportAs(ALICE);
    loginAs(BOB);
    expect((await PATCH(jsonRequest("PATCH", updated), ctx(id))).status).toBe(
      404,
    );
    const saved = await prisma.report.findUniqueOrThrow({ where: { id } });
    expect(saved.title).toBe("日報");
  });

  it("入力値が不正なら 422、JSON が不正なら 400", async () => {
    const { id } = await createReportAs(ALICE);
    loginAs(ALICE);
    expect(
      (await PATCH(jsonRequest("PATCH", { title: "" }), ctx(id))).status,
    ).toBe(422);
    expect((await PATCH(jsonRequest("PATCH", "{bad"), ctx(id))).status).toBe(
      400,
    );
  });
});

describe("DELETE /api/reports/:id", () => {
  it("他ユーザーの日報は 404 で削除しない。自分の日報は 204 で削除し、2 回目は 404", async () => {
    const { id } = await createReportAs(ALICE);
    const request = new Request("http://localhost");

    loginAs(BOB);
    expect((await DELETE(request, ctx(id))).status).toBe(404);
    expect(await prisma.report.count()).toBe(1);

    loginAs(ALICE);
    expect((await DELETE(request, ctx(id))).status).toBe(204);
    expect(await prisma.report.count()).toBe(0);
    expect((await DELETE(request, ctx(id))).status).toBe(404);
  });
});
