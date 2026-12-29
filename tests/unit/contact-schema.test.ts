import { expect, it } from "vitest";
import { contactSchema } from "@/schemas/contact";

const valid = { name: "Test User", email: "test@example.com", message: "A long enough message" };

it("accepts valid input", () => expect(contactSchema.safeParse(valid).success).toBe(true));
it.each([{ email: "bad" }, { name: " " }, { message: null }, { website: "spam" }])(
  "rejects %o",
  (override) => expect(contactSchema.safeParse({ ...valid, ...override }).success).toBe(false),
);
