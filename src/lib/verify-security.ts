import { hashPassword, verifyPassword } from "./password";
import {
  checkLoginRateLimit,
  clearLoginRateLimit,
  recordFailedLoginAttempt,
} from "./rate-limit";
import { sanitizeMultilineText, sanitizeText, sanitizeUrl } from "./sanitize";

function assert(cond: boolean, message: string) {
  if (!cond) throw new Error(`Assertion failed: ${message}`);
}

function run() {
  // 1. Password hashing & constant-time verification
  const hash1 = hashPassword("StrongPass!987");
  const hash2 = hashPassword("StrongPass!987");
  assert(hash1 !== hash2, "Same password must produce distinct salted hashes");
  assert(verifyPassword("StrongPass!987", hash1), "Valid password must verify");
  assert(!verifyPassword("WrongPass", hash1), "Invalid password must fail");
  assert(!verifyPassword("StrongPass!987", "invalid$hash"), "Malformed hash must fail");

  // 2. Input sanitization
  assert(
    sanitizeText("  <b>Hello</b>\u0000  World  ") === "Hello World",
    "sanitizeText must strip tags and control characters"
  );
  assert(
    !sanitizeMultilineText("Line 1\n<script>alert(1)</script>Line 2").includes("<script>"),
    "sanitizeMultilineText must strip script blocks"
  );
  assert(sanitizeUrl("javascript:alert(1)") === null, "Must reject javascript: URLs");
  assert(sanitizeUrl("https://example.com/img.png") === "https://example.com/img.png", "Must allow https URLs");
  assert(sanitizeUrl("/images/avatar.jpg") === "/images/avatar.jpg", "Must allow relative paths");

  // 3. Login rate limiting
  const ip = "127.0.0.1";
  const email = "test-admin@example.com";
  clearLoginRateLimit(ip, email);
  for (let i = 0; i < 5; i++) {
    assert(checkLoginRateLimit(ip, email).allowed, `Attempt ${i + 1} should be allowed`);
    recordFailedLoginAttempt(ip, email);
  }
  const blocked = checkLoginRateLimit(ip, email);
  assert(!blocked.allowed && blocked.retryAfterSeconds > 0, "6th attempt must be rate-limited");
  clearLoginRateLimit(ip, email);
  assert(checkLoginRateLimit(ip, email).allowed, "Clearing rate limit must restore access");

  console.log("[verify-security] All password, sanitization, and rate-limit checks passed.");
}

run();
