interface BucketEntry {
  attempts: number[];
  blockedUntil: number;
}

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_ATTEMPTS = 5;
const BLOCK_DURATION_MS = 15 * 60 * 1000; // 15 minutes

const globalForRateLimit = globalThis as unknown as {
  __talLoginRateLimit?: Map<string, BucketEntry>;
};

function getStore(): Map<string, BucketEntry> {
  if (!globalForRateLimit.__talLoginRateLimit) {
    globalForRateLimit.__talLoginRateLimit = new Map();
  }
  return globalForRateLimit.__talLoginRateLimit;
}

function makeKey(ip: string, email: string): string {
  return `${ip.toLowerCase()}::${email.toLowerCase()}`;
}

export function checkLoginRateLimit(
  ip: string,
  email: string
): { allowed: boolean; retryAfterSeconds: number; remaining: number } {
  const store = getStore();
  const key = makeKey(ip, email);
  const now = Date.now();
  const entry = store.get(key);

  if (!entry) {
    return { allowed: true, retryAfterSeconds: 0, remaining: MAX_ATTEMPTS };
  }

  if (entry.blockedUntil > now) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((entry.blockedUntil - now) / 1000),
      remaining: 0,
    };
  }

  const recent = entry.attempts.filter((ts) => now - ts < WINDOW_MS);
  entry.attempts = recent;

  if (recent.length >= MAX_ATTEMPTS) {
    entry.blockedUntil = now + BLOCK_DURATION_MS;
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil(BLOCK_DURATION_MS / 1000),
      remaining: 0,
    };
  }

  return {
    allowed: true,
    retryAfterSeconds: 0,
    remaining: Math.max(0, MAX_ATTEMPTS - recent.length),
  };
}

export function recordFailedLoginAttempt(ip: string, email: string): void {
  const store = getStore();
  const key = makeKey(ip, email);
  const now = Date.now();
  const existing = store.get(key) || { attempts: [], blockedUntil: 0 };
  existing.attempts = existing.attempts.filter((ts) => now - ts < WINDOW_MS);
  existing.attempts.push(now);
  if (existing.attempts.length >= MAX_ATTEMPTS) {
    existing.blockedUntil = now + BLOCK_DURATION_MS;
  }
  store.set(key, existing);
}

export function clearLoginRateLimit(ip: string, email: string): void {
  getStore().delete(makeKey(ip, email));
}
