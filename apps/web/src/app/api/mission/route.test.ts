import { afterEach, expect, test, vi } from "vitest";
import { GET } from "./route";

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
test("missing server configuration fails closed", async () => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", ""); vi.stubEnv("SUPABASE_SECRET_KEY", "");
  const response = await GET();
  expect(response.status).toBe(503);
  expect(response.headers.get("cache-control")).toBe("no-store");
});
test("upstream failure returns no trace or credential details", async () => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.invalid"); vi.stubEnv("SUPABASE_SECRET_KEY", "unit-test-key");
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("private upstream failure", { status: 500 })));
  const response = await GET(); const body = await response.text();
  expect(response.status).toBe(503); expect(body).not.toContain("unit-test-key"); expect(body).not.toContain("private upstream");
});
test("successful reads use a fixed table and field allowlist", async () => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.invalid"); vi.stubEnv("SUPABASE_SECRET_KEY", "unit-test-key");
  const fetcher = vi.fn().mockImplementation(async (url: string) => new Response(JSON.stringify(url.includes("research_missions") ? [{id:"fixture-id",mission_key:"fixture-amd-2026-11-12",status:"completed",is_simulated:true}] : [])));
  vi.stubGlobal("fetch", fetcher);
  const response = await GET(); const body = await response.json();
  expect(response.status).toBe(200); expect(body.mission.is_simulated).toBe(true); expect(body.mission.id).toBeUndefined();
  expect(fetcher).toHaveBeenCalledTimes(9); expect(JSON.stringify(body)).not.toContain("unit-test-key");
});
