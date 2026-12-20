export function normalizePhone(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().replace(/[()\s.-]/g, "");
  return /^\+[1-9]\d{7,14}$/.test(normalized) ? normalized : null;
}

function hex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function fromHex(value: string): Uint8Array | null {
  if (!/^(?:[a-f0-9]{2})+$/i.test(value)) return null;
  return Uint8Array.from(value.match(/.{2}/g) || [], (byte) => parseInt(byte, 16));
}

export async function digest(value: string): Promise<string> {
  return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value))));
}

export async function hmacHex(secret: string, value: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return hex(new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value))));
}

export function decodeBase32(value: string): Uint8Array | null {
  if (!/^[A-Z2-7]+=*$/i.test(value)) return null;
  const normalized = value.toUpperCase().replace(/=+$/, "");
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = "";
  for (const character of normalized) {
    const index = alphabet.indexOf(character);
    if (index < 0) return null;
    bits += index.toString(2).padStart(5, "0");
  }
  const bytes: number[] = [];
  for (let offset = 0; offset + 8 <= bits.length; offset += 8) {
    bytes.push(parseInt(bits.slice(offset, offset + 8), 2));
  }
  return new Uint8Array(bytes);
}

export async function totpAt(secret: string, timeMs: number): Promise<string | null> {
  const keyBytes = decodeBase32(secret);
  if (!keyBytes || keyBytes.length < 10) return null;
  const key = await crypto.subtle.importKey(
    "raw",
    keyBytes,
    { name: "HMAC", hash: "SHA-1" },
    false,
    ["sign"],
  );
  const counter = BigInt(Math.floor(timeMs / 30000));
  const message = new Uint8Array(8);
  new DataView(message.buffer).setBigUint64(0, counter);
  const hash = new Uint8Array(await crypto.subtle.sign("HMAC", key, message));
  const offset = hash[hash.length - 1] & 0x0f;
  const binary = ((hash[offset] & 0x7f) << 24) |
    ((hash[offset + 1] & 0xff) << 16) |
    ((hash[offset + 2] & 0xff) << 8) |
    (hash[offset + 3] & 0xff);
  return String(binary % 1000000).padStart(6, "0");
}

export async function verifyTotp(secret: string, supplied: unknown, timeMs = Date.now()): Promise<boolean> {
  if (typeof supplied !== "string" || !/^\d{6}$/.test(supplied)) return false;
  let matched = false;
  for (const offset of [-1, 0, 1]) {
    const expected = await totpAt(secret, timeMs + offset * 30000);
    if (!expected) continue;
    let difference = 0;
    for (let index = 0; index < expected.length; index += 1) {
      difference |= expected.charCodeAt(index) ^ supplied.charCodeAt(index);
    }
    matched = matched || difference === 0;
  }
  return matched;
}

export function parsePasswordHash(encoded: string) {
  const parts = encoded.split("$");
  if (
    parts.length !== 4 ||
    parts[0] !== "pbkdf2-sha256" ||
    !/^\d+$/.test(parts[1])
  ) return null;
  const iterations = Number(parts[1]);
  const salt = fromHex(parts[2]);
  const expected = fromHex(parts[3]);
  if (
    !Number.isSafeInteger(iterations) || iterations < 100_000 || iterations > 500_000 ||
    !salt || salt.length !== 16 || !expected || expected.length !== 32
  ) return null;
  return { iterations, salt, expected };
}

export async function verifyPassword(password: unknown, encoded: string): Promise<boolean> {
  if (typeof password !== "string" || password.length > 1024) return false;
  const parsed = parsePasswordHash(encoded);
  if (!parsed) return false;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const actual = new Uint8Array(await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: parsed.salt, iterations: parsed.iterations },
    key,
    parsed.expected.length * 8,
  ));
  let difference = 0;
  for (let index = 0; index < parsed.expected.length; index += 1) {
    difference |= actual[index] ^ parsed.expected[index];
  }
  return difference === 0;
}

export function randomToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  const binary = String.fromCharCode(...bytes);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function randomOtp(): string {
  const range = 0x100000000;
  const ceiling = Math.floor(range / 10000) * 10000;
  const bytes = new Uint32Array(1);
  do {
    crypto.getRandomValues(bytes);
  } while (bytes[0] >= ceiling);
  return String(bytes[0] % 10000).padStart(4, "0");
}
