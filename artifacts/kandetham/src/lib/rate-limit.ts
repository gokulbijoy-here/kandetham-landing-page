import { createHash } from "node:crypto";

const requests = new Map<string, { count: number; resetAt: number }>();
const WINDOW = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

// Basic per-process protection, not a distributed quota. The bounded map holds
// hashes rather than raw IP addresses and is pruned on each request.
export function checkRateLimit(ip: string, now = Date.now()) {
  for (const [key, bucket] of requests) {
    if (bucket.resetAt <= now) requests.delete(key);
  }
  const key = createHash("sha256").update(ip).digest("hex");
  const current = requests.get(key);
  if (current && current.count >= MAX_REQUESTS) {
    return { allowed: false, retryAfter: Math.ceil((current.resetAt - now) / 1000) };
  }
  if (current) current.count++;
  else if (requests.size < 10000) requests.set(key, { count: 1, resetAt: now + WINDOW });
  else return { allowed: false, retryAfter: 60 };
  return { allowed: true, retryAfter: 0 };
}
