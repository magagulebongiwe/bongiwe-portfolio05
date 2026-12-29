"use client";
import { useRef, useState } from "react";
import type { ContactInput } from "@/schemas/contact";

export function useContactSubmit() {
  const inFlight = useRef(false);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");

  async function submit(input: ContactInput): Promise<boolean> {
    if (inFlight.current) return false; // blocks duplicate submissions
    inFlight.current = true;
    setPending(true);
    setStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
        signal: AbortSignal.timeout(10_000),
      });
      const data = (await response.json()) as { message?: string };
      setStatus(data.message ?? "Something went wrong. Please try again.");
      return response.ok;
    } catch {
      setStatus("We could not confirm delivery. Check your connection before retrying.");
      return false;
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }
  return { submit, pending, status };
}
