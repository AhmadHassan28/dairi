import { afterEach, describe, expect, it, vi } from "vitest";

const { createSupabaseServerClient } = vi.hoisted(() => ({ createSupabaseServerClient: vi.fn() }));
vi.mock("@/lib/supabase/server", () => ({ createSupabaseServerClient }));

import { getAdminUser } from "@/lib/auth/admin";

afterEach(() => {
  vi.clearAllMocks();
});

describe("server admin authorization", () => {
  it("denies a signed-out user", async () => {
    createSupabaseServerClient.mockResolvedValue({ auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) } });
    await expect(getAdminUser()).resolves.toBeNull();
  });

  it("denies a non-admin user, including user_metadata role claims", async () => {
    const user = { id: "user-1", app_metadata: {}, user_metadata: { role: "admin" } };
    createSupabaseServerClient.mockResolvedValue({ auth: { getUser: vi.fn().mockResolvedValue({ data: { user } }) } });
    await expect(getAdminUser()).resolves.toBeNull();
  });

  it("allows only an app_metadata admin", async () => {
    const user = { id: "admin-1", app_metadata: { role: "admin" }, user_metadata: {} };
    createSupabaseServerClient.mockResolvedValue({ auth: { getUser: vi.fn().mockResolvedValue({ data: { user } }) } });
    await expect(getAdminUser()).resolves.toEqual(user);
  });
});
