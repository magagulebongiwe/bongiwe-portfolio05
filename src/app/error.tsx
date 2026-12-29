"use client";
import { Message } from "@/components/feedback/Message";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <Message title="This page could not load">
      <p>Check your connection, then try again.</p>
      <button type="button" onClick={reset} className="text-accent">
        Try again
      </button>
    </Message>
  );
}
