export function createRateLimiter({ windowMs = 15 * 60 * 1000, max = 300, message = 'Too many requests. Please try again later.' } = {}) {
  const buckets = new Map();
  let lastSweep = 0;

  return function rateLimit(request, response, next) {
    const now = Date.now();
    const key = request.ip || request.socket.remoteAddress || 'unknown';
    let bucket = buckets.get(key);
    if (!bucket || bucket.resetAt <= now) bucket = { count: 0, resetAt: now + windowMs };

    if (bucket.count >= max) {
      response.setHeader('Retry-After', String(Math.max(1, Math.ceil((bucket.resetAt - now) / 1000))));
      return response.status(429).json({ success: false, message });
    }

    bucket.count += 1;
    buckets.set(key, bucket);
    if (buckets.size > 10000 && now - lastSweep > 60_000) {
      for (const [entryKey, entry] of buckets) if (entry.resetAt <= now) buckets.delete(entryKey);
      lastSweep = now;
    }
    return next();
  };
}
