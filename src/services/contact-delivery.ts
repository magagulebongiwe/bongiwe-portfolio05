import type { ContactInput } from "@/schemas/contact";

export async function deliverContact({ name, email, message }: ContactInput): Promise<void> {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) throw new Error("Contact delivery is not configured");
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, message }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Contact delivery failed");
}
