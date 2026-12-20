function logError(message: string, error?: unknown) {
  console.error(`[linknamu] ${message}`, error ?? "");
}

export const logger = { error: logError };
