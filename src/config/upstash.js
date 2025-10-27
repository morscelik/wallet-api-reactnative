import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// Redis bağlantısı oluştur
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

// Rate limiter'ı oluştur
const rateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "60 s"), // her 10 saniyede 10 istek
  analytics: true, // opsiyonel
  prefix: "rate_limiter", // opsiyonel
});

export default rateLimit;
