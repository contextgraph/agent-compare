import { indexableRoutes } from "./routes";
import { SITE_URL } from "./site";

export type FeedbackEvent = {
  type: "feedback";
  path: string;
  helpful: boolean;
  ts: string;
};

export type OutboundEvent = {
  type: "outbound";
  path: string;
  href: string;
  ts: string;
};

export type SignalEvent = FeedbackEvent | OutboundEvent;

export type SignalResult = { ok: true; event: SignalEvent } | { ok: false };

function allowedPaths(): Set<string> {
  return new Set(
    indexableRoutes()
      .filter((route) => route.kind === "agent" || route.kind === "question" || route.kind === "vs")
      .map((route) => route.path),
  );
}

function httpsHref(value: unknown): string | null {
  if (typeof value !== "string" || value.length === 0 || value.length > 2000) return null;
  if (/[\u0000-\u001F\s]/.test(value)) return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;
  if (url.username || url.password) return null;
  if (url.origin === new URL(SITE_URL).origin) return null;
  return url.toString();
}

/** Validate a feedback or outbound beacon. Extra fields are dropped and never logged. */
export function interpretSignal(input: unknown, now = new Date()): SignalResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { ok: false };
  const record = input as Record<string, unknown>;
  if (typeof record.path !== "string" || !allowedPaths().has(record.path)) return { ok: false };
  const ts = now.toISOString();
  if (record.type === "feedback") {
    if (typeof record.helpful !== "boolean") return { ok: false };
    return { ok: true, event: { type: "feedback", path: record.path, helpful: record.helpful, ts } };
  }
  if (record.type === "outbound") {
    const href = httpsHref(record.href);
    if (!href) return { ok: false };
    return { ok: true, event: { type: "outbound", path: record.path, href, ts } };
  }
  return { ok: false };
}
