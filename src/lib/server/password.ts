import { scryptSync, timingSafeEqual } from 'node:crypto';

const KEY_LENGTH = 64;

export function verifyPassword(password: string, passwordHash: string): boolean {
  const [salt, hash] = passwordHash.split(':');
  if (!salt || !hash) return false;

  const expectedHash = Buffer.from(hash, 'hex');
  const actualHash = scryptSync(password, salt, KEY_LENGTH);

  return expectedHash.length === actualHash.length && timingSafeEqual(expectedHash, actualHash);
}
