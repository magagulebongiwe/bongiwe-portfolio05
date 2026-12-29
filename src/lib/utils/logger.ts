/** Logs the error type only, so messages containing URLs or personal data stay out of logs. */
export function logError(context: string, error: unknown): void {
  console.error(`[${context}]`, error instanceof Error ? error.name : "UnknownError");
}
