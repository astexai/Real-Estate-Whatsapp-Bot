const buckets = new Map();

export function checkRateLimit(key, options = {}) {
  const limit = options.limit || 60;
  const windowMs = options.windowMs || 60_000;
  const now = Date.now();

  if (!buckets.has(key)) {
    buckets.set(key, []);
  }

  const timestamps = buckets.get(key).filter((ts) => now - ts < windowMs);

  if (timestamps.length >= limit) {
    return { allowed: false, remaining: 0 };
  }

  timestamps.push(now);
  buckets.set(key, timestamps);

  return { allowed: true, remaining: limit - timestamps.length };
}
