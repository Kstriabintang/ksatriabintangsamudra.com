// Fixed-window rate limiting on KV. KV is eventually consistent, so limits are approximate —
// good enough to stop casual abuse of the contact form and AI endpoints.

/** The address is stored only as a SHA-256 hash that changes every window, as the privacy page says. */
export async function windowKey(bucket: string, ip: string, windowSeconds: number, now = Date.now()): Promise<string> {
  const win = Math.floor(now / 1000 / windowSeconds);
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${bucket}:${win}:${ip}`));
  const hash = Array.from(new Uint8Array(digest, 0, 16), (b) => b.toString(16).padStart(2, '0')).join('');
  return `rl:${bucket}:${hash}:${win}`;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
}

export async function rateLimit(
  kv: KVNamespace,
  bucket: string,
  ip: string,
  limit: number,
  windowSeconds = 3600,
): Promise<RateLimitResult> {
  const key = await windowKey(bucket, ip, windowSeconds);
  const current = Number((await kv.get(key)) ?? '0') || 0;
  if (current >= limit) return { allowed: false, remaining: 0 };
  await kv.put(key, String(current + 1), { expirationTtl: windowSeconds + 60 });
  return { allowed: true, remaining: limit - current - 1 };
}
