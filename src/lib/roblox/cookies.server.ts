/**
 * Encrypted HttpOnly cookies. Roblox tokens live only inside these, so page
 * JavaScript can never read them. Large values are split across numbered
 * cookies because browsers cap a single cookie at about 4 KB.
 */
import { createHash } from "node:crypto";
import { EncryptJWT, jwtDecrypt } from "jose";

const CHUNK = 3500;
const MAX_CHUNKS = 5;

function key(secret: string): Uint8Array {
  return createHash("sha256").update(secret).digest();
}

export function parseCookies(request: Request): Map<string, string> {
  const jar = new Map<string, string>();
  for (const part of (request.headers.get("cookie") ?? "").split(";")) {
    const at = part.indexOf("=");
    if (at > 0) jar.set(part.slice(0, at).trim(), part.slice(at + 1).trim());
  }
  return jar;
}

export async function readSealed<T>(
  request: Request,
  name: string,
  secret: string,
): Promise<T | null> {
  const jar = parseCookies(request);
  let token = "";
  for (let i = 0; i < MAX_CHUNKS; i += 1) {
    const chunk = jar.get(`${name}.${i}`);
    if (!chunk) break;
    token += chunk;
  }
  if (!token) return null;
  try {
    const { payload } = await jwtDecrypt(token, key(secret), { audience: name });
    return payload.data as T;
  } catch {
    return null; // tampered, expired, or sealed with an older secret
  }
}

function serialize(name: string, value: string, maxAge: number, secure: boolean): string {
  return `${name}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure ? "; Secure" : ""}`;
}

export function clearCookie(headers: Headers, request: Request, name: string, secure: boolean, from = 0) {
  const jar = parseCookies(request);
  for (let i = from; i < MAX_CHUNKS; i += 1) {
    if (jar.has(`${name}.${i}`)) headers.append("set-cookie", serialize(`${name}.${i}`, "", 0, secure));
  }
}

export async function writeSealed(
  headers: Headers,
  request: Request,
  name: string,
  data: unknown,
  secret: string,
  maxAge: number,
  secure: boolean,
): Promise<void> {
  const token = await new EncryptJWT({ data })
    .setProtectedHeader({ alg: "dir", enc: "A256GCM" })
    .setAudience(name)
    .setIssuedAt()
    .setExpirationTime(`${maxAge}s`)
    .encrypt(key(secret));
  const count = Math.ceil(token.length / CHUNK);
  if (count > MAX_CHUNKS) throw new Error("Session is too large to store.");
  for (let i = 0; i < count; i += 1) {
    headers.append(
      "set-cookie",
      serialize(`${name}.${i}`, token.slice(i * CHUNK, (i + 1) * CHUNK), maxAge, secure),
    );
  }
  clearCookie(headers, request, name, secure, count);
}
