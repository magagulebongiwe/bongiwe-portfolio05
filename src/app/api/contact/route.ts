import { z } from "zod";
import { logError } from "@/lib/utils/logger";
import { contactSchema } from "@/schemas/contact";
import { deliverContact } from "@/services/contact-delivery";

const reply = (status: number, message: string, fields?: object) =>
  Response.json({ message, fields }, { status });

export async function POST(request: Request) {
  const text = await request.text().catch(() => "");
  if (text.length > 10_000) return reply(413, "Your message is too long. Shorten it and resend.");

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return reply(400, "The request could not be read. Refresh the page and try again.");
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return reply(400, "Check the highlighted fields.", z.flattenError(parsed.error).fieldErrors);
  }
  try {
    await deliverContact(parsed.data);
    return reply(200, "Message sent.");
  } catch (error) {
    logError("contact", error);
    return reply(503, "Your message was not sent. Please try again later.");
  }
}
