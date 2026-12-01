export type WebhookType = "login" | "register" | "re-entry" | "deposit";

export type WebhookPayload = {
  type: WebhookType;
  email: string;
  password?: string;
  meta?: Record<string, unknown>;
};

/** Fire-and-forget: never throws, never blocks navigation. */
export function sendEvent(payload: WebhookPayload): Promise<Response | null> {
  return fetch("/api/webhook", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => null);
}

export function settleAll(events: Promise<unknown>[]): Promise<void> {
  return Promise.allSettled(events).then(() => undefined);
}
