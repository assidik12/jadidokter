import { getRedisClient } from "@/lib/redis";

interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetInSeconds: number;
}

interface MemoryBucket {
  count: number;
  expiresAt: number;
}

const memoryBuckets = new Map<string, MemoryBucket>();

/**
 * Sliding/fixed-window rate limiter backed by TCP Redis when available,
 * falling back to an in-memory Map for local runs without Docker Redis.
 */
export async function checkRateLimit(
  identifier: string,
  limit = 20,
  windowSeconds = 60
): Promise<RateLimitResult> {
  const safeId = identifier.replace(/[^a-zA-Z0-9.:_-]/g, "_").slice(0, 64);
  const key = `ratelimit:ai:${safeId}`;
  const redis = getRedisClient();

  if (redis) {
    try {
      const current = await redis.incr(key);
      if (current === 1) {
        await redis.expire(key, windowSeconds);
      }
      const ttl = await redis.ttl(key);
      return {
        allowed: current <= limit,
        remaining: Math.max(0, limit - current),
        resetInSeconds: ttl > 0 ? ttl : windowSeconds,
      };
    } catch {
      // Fallback to in-memory limiter if Redis is temporarily unreachable
    }
  }

  const now = Date.now();
  const existing = memoryBuckets.get(key);

  if (!existing || existing.expiresAt <= now) {
    memoryBuckets.set(key, {
      count: 1,
      expiresAt: now + windowSeconds * 1000,
    });
    return {
      allowed: true,
      remaining: limit - 1,
      resetInSeconds: windowSeconds,
    };
  }

  existing.count += 1;
  const resetInSeconds = Math.max(
    1,
    Math.ceil((existing.expiresAt - now) / 1000)
  );
  return {
    allowed: existing.count <= limit,
    remaining: Math.max(0, limit - existing.count),
    resetInSeconds,
  };
}
