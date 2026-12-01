export const SESSION_COOKIE = "wt_session";

/** httpOnly cookie stub — written by /api/session, read by middleware. */
export async function writeSessionCookie(email: string): Promise<void> {
  await fetch("/api/session", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email }),
  }).catch(() => null);
}

export async function clearSessionCookie(): Promise<void> {
  await fetch("/api/session", { method: "DELETE" }).catch(() => null);
}
