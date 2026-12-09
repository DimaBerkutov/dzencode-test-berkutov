import { jwtVerify, SignJWT } from 'jose';

import type { User } from '@/types/user';

export const SESSION_COOKIE = 'session';
export const SESSION_DURATION = 60 * 60 * 8;

const ALGORITHM = 'HS256';

function getSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET is not set');

  return new TextEncoder().encode(secret);
}

export function createToken(user: User): Promise<string> {
  return new SignJWT()
    .setProtectedHeader({ alg: ALGORITHM })
    .setSubject(String(user.id))
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION}s`)
    .sign(getSecret());
}

export async function verifyToken(token: string | undefined): Promise<number | null> {
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getSecret(), { algorithms: [ALGORITHM] });
    return Number(payload.sub) || null;
  } catch {
    return null;
  }
}
