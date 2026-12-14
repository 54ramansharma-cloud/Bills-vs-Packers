interface CacheEntry<T> {
  value: T;
  fetchedAt: number;
  expiresAt: number;
}

interface RateBucket {
  count: number;
  resetAt: number;
}

const MAX_CACHE_ENTRIES = 150;
const memoryCache = new Map<string, CacheEntry<unknown>>();
const rateBuckets = new Map<string, RateBucket>();

export function getTempCache<T>(key: string): {
  value: T;
  fetchedAt: number;
  isExpired: boolean;
} | null {
  const entry = memoryCache.get(key) as CacheEntry<T> | undefined;
  if (!entry) return null;
  return {
    value: entry.value,
    fetchedAt: entry.fetchedAt,
    isExpired: Date.now() > entry.expiresAt,
  };
}

export function setTempCache<T>(key: string, value: T, ttlSeconds: number): number {
  if (memoryCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey) memoryCache.delete(oldestKey);
  }
  const now = Date.now();
  memoryCache.set(key, {
    value,
    fetchedAt: now,
    expiresAt: now + Math.max(1, ttlSeconds) * 1000,
  });
  return now;
}

export function checkRateLimit(
  identifier: string,
  maxRequests = 60,
  windowMs = 60_000,
): { allowed: boolean; remaining: number; resetInSeconds: number } {
  const now = Date.now();
  const current = rateBuckets.get(identifier);

  if (!current || now > current.resetAt) {
    if (rateBuckets.size > 1000) {
      rateBuckets.clear();
    }
    rateBuckets.set(identifier, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      remaining: maxRequests - 1,
      resetInSeconds: Math.ceil(windowMs / 1000),
    };
  }

  if (current.count >= maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      resetInSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - current.count),
    resetInSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
  };
}

export function getClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return headers.get('x-real-ip') || 'anonymous';
}
