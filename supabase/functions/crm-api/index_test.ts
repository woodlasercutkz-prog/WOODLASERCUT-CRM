import { decodeBase32, normalizePhone, totpAt, verifyPassword, verifyTotp } from "./auth-crypto.ts";

Deno.test("phone normalization accepts formatted international numbers only", () => {
  if (normalizePhone("+1 (202) 555-0123") !== "+12025550123") throw new Error("Formatted phone was rejected.");
  if (normalizePhone("2025550123") !== null) throw new Error("A phone without country code was accepted.");
});

Deno.test("TOTP follows RFC 6238 and validates the adjacent time window", async () => {
  const secret = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ";
  const code = await totpAt(secret, 59000);
  if (code !== "287082") throw new Error("TOTP test vector did not match.");
  if (!await verifyTotp(secret, code, 59000)) throw new Error("Valid TOTP code was rejected.");
  if (await verifyTotp(secret, "000000", 59000)) throw new Error("Invalid TOTP code was accepted.");
  if (decodeBase32("not base32!") !== null) throw new Error("Invalid Base32 secret was accepted.");
});

Deno.test("seller password verifier accepts its PBKDF2 format and rejects invalid hashes", async () => {
  const password = "correct horse battery staple";
  const salt = Uint8Array.from({ length: 16 }, (_, index) => index);
  const iterations = 100000;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const hash = new Uint8Array(await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations },
    key,
    256,
  ));
  const encoded = `pbkdf2-sha256$${iterations}$${toHex(salt)}$${toHex(hash)}`;
  if (!await verifyPassword(password, encoded)) throw new Error("Correct password was rejected.");
  if (await verifyPassword("wrong password", encoded)) throw new Error("Incorrect password was accepted.");
  if (await verifyPassword(password, "invalid")) throw new Error("Invalid password hash was accepted.");
});

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
