import { Redis as UpstashRedis } from "@upstash/redis";
import IORedis from "ioredis";

export interface RedisLike {
  get(key: string): Promise<string | null>;
  set(
    key: string,
    value: string,
    mode?: "EX",
    ttlSeconds?: number
  ): Promise<unknown>;
  incr(key: string): Promise<number>;
  expire(key: string, seconds: number): Promise<unknown>;
  ttl(key: string): Promise<number>;
}

const globalForRedis = globalThis as unknown as {
  redis: RedisLike | null | undefined;
};

/**
 * Returns a configured Redis client supporting Upstash REST (UPSTASH_REDIS_REST_URL + TOKEN)
 * or TCP (REDIS_URL via ioredis), or null when neither is configured.
 */
export function getRedisClient(): RedisLike | null {
  if (globalForRedis.redis !== undefined) {
    return globalForRedis.redis;
  }

  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (upstashUrl && upstashToken) {
    const upstash = new UpstashRedis({
      url: upstashUrl,
      token: upstashToken,
    });

    const adapter: RedisLike = {
      get: (key) => upstash.get<string>(key),
      set: (key, value, mode, ttlSeconds) =>
        mode === "EX" && ttlSeconds
          ? upstash.set(key, value, { ex: ttlSeconds })
          : upstash.set(key, value),
      incr: (key) => upstash.incr(key),
      expire: (key, seconds) => upstash.expire(key, seconds),
      ttl: (key) => upstash.ttl(key),
    };

    globalForRedis.redis = adapter;
    return adapter;
  }

  const redisUrl = process.env.REDIS_URL;
  if (!redisUrl) {
    globalForRedis.redis = null;
    return null;
  }

  const client = new IORedis(redisUrl, {
    maxRetriesPerRequest: 1,
    connectTimeout: 2000,
    lazyConnect: true,
  });

  client.on("error", () => {
    // Prevent unhandled error crashes when local Docker Redis is stopped
  });

  globalForRedis.redis = client as unknown as RedisLike;
  return globalForRedis.redis;
}
