// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { POST } from "@/app/api/contact/route";

const post = (body: string) =>
  POST(new Request("http://test/api/contact", { method: "POST", body }));
const valid = JSON.stringify({
  name: "Test",
  email: "a@example.com",
  message: "Hello there, team",
});

afterEach(() => vi.unstubAllEnvs());

it("rejects malformed JSON", async () => expect((await post("{")).status).toBe(400));
it("returns 503 when delivery is not configured", async () => {
  vi.stubEnv("CONTACT_WEBHOOK_URL", "");
  vi.spyOn(console, "error").mockImplementation(() => {});
  expect((await post(valid)).status).toBe(503);
});
